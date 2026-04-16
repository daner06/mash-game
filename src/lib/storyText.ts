import { STORY_MAX_CHARS, STORY_MAX_LINES } from '../config/mashGame';

/** Trims model output to configured line and character limits. */
export function normalizeStoryText(raw: string): string {
  const lines = raw
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  let text = lines.slice(0, STORY_MAX_LINES).join('\n');
  if (text.length > STORY_MAX_CHARS) {
    text = text.slice(0, STORY_MAX_CHARS).trimEnd();
  }
  return text;
}
