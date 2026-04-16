import { AI_SUGGESTIONS_PER_CATEGORY } from '../config/mashGame';

const words = {
  adjectives: [
    'Ancient',
    'Cosmic',
    'Enchanted',
    'Forgotten',
    'Gilded',
    'Haunted',
    'Invisible',
    'Jade',
    'Kaleidoscopic',
    'Luminous',
    'Mystic',
    'Neon',
    'Obsidian',
    'Phantom',
    'Quantum',
    'Rustic',
    'Sapphire',
    'Tiny',
    'Underwater',
    'Velvet',
    'Wandering',
    'Xenon',
    'Yacht-sized',
    'Zen',
    'Solar',
    'Crystalline',
    'Forbidden',
    'Gloomy',
    'Hyper',
    'Ivory',
  ],
  nouns: {
    home: [
      'Treehouse',
      'Submarine',
      'Cloud Palace',
      'Igloo',
      'Spaceship',
      'Yurt',
      'Lighthouse',
      'Bunker',
      'Castle',
      'Floating Island',
      'Hobbit Hole',
      'Penthouse',
      'Converted Bus',
      'Skyscraper',
      'Cottage',
      'Bungalow',
      'Mansion',
      'Apartment',
      'Houseboat',
      'Cabin',
    ],
    partner: [
      'Time Traveler',
      'Barista',
      'Librarian',
      'Chef',
      'Astronaut',
      'Pirate Captain',
      'Robot',
      'Dragon Tamer',
      'Wizard',
      'Scientist',
      'Musician',
      'Nomad',
      'Philosopher',
      'Painter',
      'Spy',
    ],
    job: [
      'Dinosaur Consultant',
      'Cloud Architect',
      'Meme Strategist',
      'Dragon Wrangler',
      'Chaos Coordinator',
      'Chief Snack Officer',
      'Rocket Scientist',
      'Submarine Chef',
      'Lighthouse Keeper',
      'Treasure Hunter',
      'Hologram Technician',
      'Moon Farmer',
      'Professional Napper',
      'Quantum Barista',
      'Time Zone Manager',
    ],
    car: [
      'Hovercraft',
      'Submarine',
      'Rocket Sled',
      'Giant Tortoise',
      'Magic Carpet',
      'Vintage Beetle',
      'Jetpack',
      'Teleporter',
      'Horse & Buggy',
      'Segway',
      'Solar Plane',
      'Invisible Car',
    ],
  },
  salaries: ['£12k', '£45k', '£75k', '£120k', '£250k', '£500k', '£1M+', '−£3k', '£0 (barter only)'],
  kidCounts: ['0', '1', '2', '3', '4', '5', '7', '11', '∞'],
};

const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]!;

const pickN = <T>(arr: T[], n: number): T[] => {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
};

const generateHome = (): string[] => {
  const count = AI_SUGGESTIONS_PER_CATEGORY;
  const pool = words.nouns.home.map((n) => {
    if (Math.random() > 0.5) return `${pick(words.adjectives)} ${n}`;
    return n;
  });
  return pickN(pool, count);
};

const generatePartner = (): string[] =>
  pickN(words.nouns.partner, AI_SUGGESTIONS_PER_CATEGORY);

const generateKids = (): string[] => pickN(words.kidCounts, AI_SUGGESTIONS_PER_CATEGORY);

const generateJob = (): string[] => pickN(words.nouns.job, AI_SUGGESTIONS_PER_CATEGORY);

const generateSalary = (): string[] => pickN(words.salaries, AI_SUGGESTIONS_PER_CATEGORY);

const generateCar = (): string[] => {
  const pool = words.nouns.car.map((n) => {
    if (Math.random() > 0.6) return `${pick(words.adjectives)} ${n}`;
    return n;
  });
  return pickN(pool, AI_SUGGESTIONS_PER_CATEGORY);
};

export type CategoryKey = 'home' | 'partner' | 'kids' | 'job' | 'salary' | 'car';

const generators: Record<CategoryKey, () => string[]> = {
  home: generateHome,
  partner: generatePartner,
  kids: generateKids,
  job: generateJob,
  salary: generateSalary,
  car: generateCar,
};

export const generateSuggestions = (categoryKey: CategoryKey): string[] =>
  generators[categoryKey]();

export const generateAllSuggestions = (): Record<CategoryKey, string[]> => ({
  home: generateHome(),
  partner: generatePartner(),
  kids: generateKids(),
  job: generateJob(),
  salary: generateSalary(),
  car: generateCar(),
});
