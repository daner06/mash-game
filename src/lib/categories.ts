import type { MashCategory } from '../types';
import { MASH_CATEGORY_COUNT } from '../config/mashGame';

export const DEFAULT_OPTIONS = {
  home: ['Mansion', 'Apartment', 'Houseboat', 'Igloo', 'Castle'],
  partner: ['Celebrity', 'Best Friend', 'Stranger', 'AI Robot', 'Prince/Princess'],
  kids: ['0', '1', '2', '3', '5'],
  job: ['Doctor', 'Artist', 'Engineer', 'Pirate', 'Astronaut'],
  salary: ['£30k', '£80k', '£150k', '£500k', '£1M+'],
  car: ['Tesla', 'Bicycle', 'Limo', 'Go Kart', 'Spaceship'],
} as const;

export type DefaultOptionsKey = keyof typeof DEFAULT_OPTIONS;

export const CATEGORY_DEFINITIONS: Omit<MashCategory, 'finalValue'>[] = [
  {
    key: 'home',
    name: '🏠 Home',
    options: [...DEFAULT_OPTIONS.home],
    placeholder: 'Mansion, Apartment, Shack, Castle',
  },
  {
    key: 'partner',
    name: '💍 Life Partner',
    options: [...DEFAULT_OPTIONS.partner],
    placeholder: 'Celebrity, Best Friend, Stranger…',
  },
  {
    key: 'kids',
    name: '👶 Kids',
    options: [...DEFAULT_OPTIONS.kids],
    placeholder: '0, 1, 2, 3, 5',
  },
  {
    key: 'job',
    name: '💼 Job',
    options: [...DEFAULT_OPTIONS.job],
    placeholder: 'Doctor, Artist, Engineer, Pirate…',
  },
  {
    key: 'salary',
    name: '💰 Salary',
    options: [...DEFAULT_OPTIONS.salary],
    placeholder: '£30k, £80k, £150k, £500k, £1M+',
  },
  {
    key: 'car',
    name: '🚗 Car',
    options: [...DEFAULT_OPTIONS.car],
    placeholder: 'Tesla, Bicycle, Limo, Go Kart, Spaceship',
  },
];

if (CATEGORY_DEFINITIONS.length !== MASH_CATEGORY_COUNT) {
  throw new Error(
    `CATEGORY_DEFINITIONS has ${CATEGORY_DEFINITIONS.length} entries but MASH_CATEGORY_COUNT is ${MASH_CATEGORY_COUNT}`,
  );
}

export const buildInitialCategories = (): MashCategory[] =>
  CATEGORY_DEFINITIONS.map((def) => ({
    ...def,
    options: [...def.options],
    finalValue: null,
  }));

export const resetCategories = (categories: MashCategory[]): void => {
  const keys = Object.keys(DEFAULT_OPTIONS) as DefaultOptionsKey[];
  keys.forEach((key, i) => {
    categories[i]!.options = [...DEFAULT_OPTIONS[key]];
    categories[i]!.finalValue = null;
  });
};
