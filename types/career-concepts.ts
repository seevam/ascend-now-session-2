// Career Concepts Types

export type ConceptType = 'job' | 'career' | 'vocation' | 'passion' | 'hobby';

export interface ConceptCard {
  id: string;
  title: string;
  description: string;
  correctCategory: ConceptType;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
  funFact?: string;
}

export interface SortingProgress {
  sessionId: string;
  startedAt: Date;
  cards: ConceptCard[];
  userPlacements: CardPlacement[];
  score: number;
  accuracy: number;
  completedAt: Date | null;
  insights: PersonalInsight[];
}

export interface CardPlacement {
  cardId: string;
  userCategory: ConceptType;
  correctCategory: ConceptType;
  isCorrect: boolean;
  timeSpent: number;
}

export interface PersonalInsight {
  type: 'strength' | 'learning' | 'reflection';
  message: string;
  relatedCards: string[];
}

export interface GameScore {
  totalCards: number;
  correctPlacements: number;
  accuracy: number;
  timeBonus: number;
  perfectCategoryBonus: number;
  finalScore: number;
  rank: ScoreRank;
}

export type ScoreRank =
  | 'Concept Explorer'
  | 'Career Learner'
  | 'Path Finder'
  | 'Career Expert'
  | 'Master Navigator';

export interface ConceptDefinition {
  name: string;
  definition: string;
  examples: string[];
  keyTraits: string[];
  emoji: string;
}

export interface StoredGameData {
  data: SortingProgress;
  version: string;
  expiry: number;
}
