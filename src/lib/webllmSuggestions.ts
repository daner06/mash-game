import type { MLCEngine } from '@mlc-ai/web-llm'
import {
  AI_SUGGESTIONS_PER_CATEGORY,
  MAX_OPTIONS_PER_CATEGORY,
  MIN_OPTIONS_PER_CATEGORY,
  STORY_MAX_LINES,
} from '../config/mashGame'
import { generateAllSuggestions, type CategoryKey } from './aiSuggestions'
import { normalizeStoryText } from './storyText'

const MODEL_ID = 'Llama-3.2-1B-Instruct-q4f16_1-MLC'

const KEYS: CategoryKey[] = ['home', 'partner', 'kids', 'job', 'salary', 'car']

let engine: MLCEngine | null = null

const extractJsonObject = (text: string): unknown => {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start === -1 || end <= start) throw new Error('No JSON object in model output')
  return JSON.parse(text.slice(start, end + 1)) as unknown
}

const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string')

const normalize = (raw: Record<string, unknown>, fallback: Record<CategoryKey, string[]>): Record<CategoryKey, string[]> => {
  const out = { ...fallback }
  for (const key of KEYS) {
    const v = raw[key]
    if (isStringArray(v)) {
      const trimmed = v.map((s) => s.trim()).filter((s) => s.length > 0)
      if (trimmed.length >= MIN_OPTIONS_PER_CATEGORY) {
        out[key] = trimmed.slice(0, MAX_OPTIONS_PER_CATEGORY)
        while (out[key].length < AI_SUGGESTIONS_PER_CATEGORY) {
          out[key].push(fallback[key][out[key].length % fallback[key].length]!)
        }
        out[key] = out[key].slice(0, AI_SUGGESTIONS_PER_CATEGORY)
      }
    }
  }
  return out
}

const buildPrompt = (playerName: string) => `You help fill a MASH fortune game. Reply with ONE JSON object only (no markdown fences, no other text).
Keys: "home","partner","kids","job","salary","car". Each value is an array of exactly ${AI_SUGGESTIONS_PER_CATEGORY} short distinct strings.
- home: dwelling types (funny ok)
- partner: who they marry
- kids: counts like "0","1","2","3"
- job: job titles
- salary: UK pounds like "£45k","£80k"
- car: vehicles
Player name for flavor: ${playerName || 'Player'}`

export const generateSuggestionsWithWebLLM = async (
  playerName: string,
  onProgress?: (text: string) => void,
): Promise<Record<CategoryKey, string[]>> => {
  const fallback = generateAllSuggestions()

  if (typeof window === 'undefined' || !('gpu' in navigator)) {
    return fallback
  }

  try {
    if (!engine) {
      const { CreateMLCEngine } = await import('@mlc-ai/web-llm')
      engine = await CreateMLCEngine(MODEL_ID, {
        initProgressCallback: (report) => {
          onProgress?.(report.text)
        },
      })
    }

    onProgress?.('Generating suggestions…')

    const completion = await engine.chat.completions.create({
      messages: [{ role: 'user', content: buildPrompt(playerName) }],
      temperature: 0.85,
      max_tokens: 900,
    })

    const content = completion.choices[0]?.message?.content?.trim() ?? ''
    const parsed = extractJsonObject(content)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return fallback
    }
    return normalize(parsed as Record<string, unknown>, fallback)
  } catch {
    return fallback
  }
}

export const generateStoryWithWebLLM = async (
  playerName: string,
  results: { name: string; value: string }[],
  onProgress?: (text: string) => void,
): Promise<string> => {
  if (typeof window === 'undefined' || !('gpu' in navigator)) {
    throw new Error('Story generation needs a browser with WebGPU enabled.')
  }

  const fortuneBlock = results.map((r) => `${r.name}: ${r.value}`).join('\n')
  const prompt = `You write playful short fiction for a family-friendly MASH fortune game.

Write a single BRIEF story about ${playerName || 'this player'}'s imagined future. Weave in these outcomes naturally (they are fixed — do not change them):
${fortuneBlock}

Rules:
- Plain text only. No markdown, no bullet list, no numbered list.
- Be concise: aim for well under ${STORY_MAX_LINES} short lines of prose (not a long essay).
- No title line unless it is one very short phrase.
- Light humor is welcome; keep it kind and inoffensive.`

  if (!engine) {
    const { CreateMLCEngine } = await import('@mlc-ai/web-llm')
    engine = await CreateMLCEngine(MODEL_ID, {
      initProgressCallback: (report) => {
        onProgress?.(report.text)
      },
    })
  }

  onProgress?.('Writing your story…')

  const completion = await engine.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.88,
    max_tokens: 450,
  })

  const content = completion.choices[0]?.message?.content?.trim() ?? ''
  if (!content) {
    throw new Error('The model returned an empty story.')
  }
  return normalizeStoryText(content)
}
