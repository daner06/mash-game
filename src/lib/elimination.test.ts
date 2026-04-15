import { describe, it, expect } from 'vitest';
import { buildEliminationSteps, parseOptions } from './elimination';

describe('buildEliminationSteps', () => {
  it('produces one surviving value per category', () => {
    const opts = [
      ['A', 'B', 'C'],
      ['X', 'Y', 'Z'],
    ];
    const { finalValues } = buildEliminationSteps(opts, 3);
    expect(finalValues).toHaveLength(2);
    expect(finalValues.every((v) => v !== null)).toBe(true);
  });

  it('the surviving value was in the original options', () => {
    const opts = [['Mansion', 'Apartment', 'Igloo', 'Castle', 'Houseboat']];
    const { finalValues } = buildEliminationSteps(opts, 5);
    expect(['Mansion', 'Apartment', 'Igloo', 'Castle', 'Houseboat']).toContain(finalValues[0]);
  });

  it('eliminates exactly n-1 options per category', () => {
    const opts = [['A', 'B', 'C', 'D']];
    const { steps } = buildEliminationSteps(opts, 2);
    const forCategory0 = steps.filter((s) => s.categoryIndex === 0);
    expect(forCategory0).toHaveLength(3);
  });

  it('is deterministic for the same magic number', () => {
    const opts = [['A', 'B', 'C', 'D', 'E']];
    const { finalValues: first } = buildEliminationSteps(opts, 4);
    const { finalValues: second } = buildEliminationSteps(opts, 4);
    expect(first[0]).toBe(second[0]);
  });

  it('different magic numbers can produce different winners', () => {
    const opts = [['A', 'B', 'C', 'D', 'E']];
    const { finalValues: withThree } = buildEliminationSteps(opts, 3);
    const { finalValues: withFive } = buildEliminationSteps(opts, 5);
    expect(withThree[0]).not.toBe(withFive[0]);
  });

  it('handles a single option per category without any steps', () => {
    const opts = [['OnlyOne'], ['AlsoOne']];
    const { steps, finalValues } = buildEliminationSteps(opts, 5);
    expect(steps).toHaveLength(0);
    expect(finalValues).toEqual(['OnlyOne', 'AlsoOne']);
  });

  it('handles multiple categories independently', () => {
    const opts = [
      ['Home1', 'Home2', 'Home3'],
      ['Job1', 'Job2'],
      ['Car1', 'Car2', 'Car3', 'Car4'],
    ];
    const { finalValues } = buildEliminationSteps(opts, 3);
    expect(finalValues[0]).toBeDefined();
    expect(finalValues[1]).toBeDefined();
    expect(finalValues[2]).toBeDefined();
  });

  it('each step records the correct remaining count', () => {
    const opts = [['A', 'B', 'C']];
    const { steps } = buildEliminationSteps(opts, 2);
    expect(steps[0]!.remainingOptionsCount).toBe(2);
    expect(steps[1]!.remainingOptionsCount).toBe(1);
  });

  it('does not mutate the original options array', () => {
    const original = ['A', 'B', 'C'];
    const opts = [[...original]];
    buildEliminationSteps(opts, 2);
    expect(opts[0]).toEqual(['A', 'B', 'C']);
  });
});

describe('parseOptions', () => {
  it('splits comma-separated values', () => {
    expect(parseOptions('Mansion, Apartment, Igloo')).toEqual(['Mansion', 'Apartment', 'Igloo']);
  });

  it('trims whitespace', () => {
    expect(parseOptions('  A , B  ,C')).toEqual(['A', 'B', 'C']);
  });

  it('filters empty segments', () => {
    expect(parseOptions('A,,B,')).toEqual(['A', 'B']);
  });

  it('returns an empty array for an empty string', () => {
    expect(parseOptions('')).toEqual([]);
  });
});
