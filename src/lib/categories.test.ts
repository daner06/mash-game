import { describe, it, expect } from 'vitest';
import { MASH_CATEGORY_COUNT } from '../config/mashGame';
import {
  DEFAULT_OPTIONS,
  CATEGORY_DEFINITIONS,
  buildInitialCategories,
  resetCategories,
} from './categories';

describe('DEFAULT_OPTIONS', () => {
  it('matches MASH_CATEGORY_COUNT', () => {
    expect(Object.keys(DEFAULT_OPTIONS)).toHaveLength(MASH_CATEGORY_COUNT);
  });

  it('each category has at least 3 options', () => {
    for (const opts of Object.values(DEFAULT_OPTIONS)) {
      expect(opts.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('CATEGORY_DEFINITIONS', () => {
  it('has the same number of entries as DEFAULT_OPTIONS', () => {
    expect(CATEGORY_DEFINITIONS).toHaveLength(Object.keys(DEFAULT_OPTIONS).length);
  });

  it('every definition has a non-empty name, key, and placeholder', () => {
    for (const def of CATEGORY_DEFINITIONS) {
      expect(def.name.length).toBeGreaterThan(0);
      expect(def.key.length).toBeGreaterThan(0);
      expect(def.placeholder.length).toBeGreaterThan(0);
    }
  });
});

describe('buildInitialCategories', () => {
  it('returns one entry per category definition', () => {
    const cats = buildInitialCategories();
    expect(cats).toHaveLength(CATEGORY_DEFINITIONS.length);
  });

  it('all finalValues start as null', () => {
    const cats = buildInitialCategories();
    expect(cats.every((c) => c.finalValue === null)).toBe(true);
  });

  it('options are copies, not references to the constant', () => {
    const cats = buildInitialCategories();
    cats[0]!.options.push('MutatedValue');
    expect(DEFAULT_OPTIONS.home).not.toContain('MutatedValue');
  });

  it('each call returns independent copies', () => {
    const a = buildInitialCategories();
    const b = buildInitialCategories();
    a[0]!.options.push('Extra');
    expect(b[0]!.options).not.toContain('Extra');
  });
});

describe('resetCategories', () => {
  it('restores options to defaults', () => {
    const cats = buildInitialCategories();
    cats[0]!.options = ['custom'];
    resetCategories(cats);
    expect(cats[0]!.options).toEqual([...DEFAULT_OPTIONS.home]);
  });

  it('clears all finalValues', () => {
    const cats = buildInitialCategories();
    cats[0]!.finalValue = 'Mansion';
    cats[1]!.finalValue = 'Robot';
    resetCategories(cats);
    expect(cats.every((c) => c.finalValue === null)).toBe(true);
  });

  it('does not change the number of categories', () => {
    const cats = buildInitialCategories();
    const originalLength = cats.length;
    resetCategories(cats);
    expect(cats).toHaveLength(originalLength);
  });
});
