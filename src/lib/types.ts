// Shared types for Kooja Farsi

export type QuestCategory =
  | "sightseeing"
  | "hidden"
  | "escape"
  | "mystery"
  | "treasure"
  | "date"
  | "cafe"
  | "educational"
  | "responsible";

export type CityId = "tehran" | "isfahan" | "kiasar" | "noshahr";

export type Difficulty = "easy" | "medium" | "hard";

export interface Category {
  id: QuestCategory;
  label: string;
  labelEn: string;
  description: string;
  emoji: string;
}

export interface QuestStop {
  title: string;
  description: string;
}

export interface Quest {
  id: string;
  slug: string;
  title: string;
  city: CityId;
  category: QuestCategory;
  shortDescription: string;
  longDescription: string;
  durationMin: number;
  distanceKm: number;
  language: string;
  priceToman: number;
  rating: number;
  reviewsCount: number;
  difficulty: Difficulty;
  isFeatured: boolean;
  isBestseller: boolean;
  image: string;
  highlights: string[];
  stops: QuestStop[];
  whatToBring: string[];
  tags: string[];
}

export interface City {
  id: CityId;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  image: string;
  questCount: number;
  bestSeason: string;
  highlights: string[];
}

export interface Review {
  id: string;
  questId: string;
  playerName: string;
  rating: number;
  comment: string;
  date: string;
}
