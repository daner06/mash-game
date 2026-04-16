import { describe, it, expect } from 'vitest';
import { STORY_MAX_LINES } from '../config/mashGame';
import { normalizeStoryText } from './storyText';

describe('normalizeStoryText', () => {
  it('trims whitespace and empty lines', () => {
    expect(normalizeStoryText('  a\n\n  b  \n')).toBe('a\nb');
  });

  it('caps by line count from config', () => {
    const many = Array.from({ length: 40 }, (_, i) => `Line ${i}`).join('\n');
    const out = normalizeStoryText(many);
    expect(out.split('\n').length).toBeLessThanOrEqual(STORY_MAX_LINES);
  });
});
