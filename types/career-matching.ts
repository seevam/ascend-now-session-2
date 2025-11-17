// types/career-matching.ts

import { DISCTrait, CombinedPersonalityProfile } from './disc-personality';

export type ClusterCategory =
  | 'agriculture_food_natural_resources'
  | 'architecture_construction'
  | 'arts_av_communication'
  | 'business_management'
  | 'education_training'
  | 'finance'
  | 'government_public_admin'
  | 'health_science'
  | 'hospitality_tourism'
  | 'human_services'
  | 'information_technology'
  | 'law_public_safety'
  | 'manufacturing'
  | 'marketing'
  | 'stem'
  | 'transportation';

export interface CareerForMatching {
  id: string;
  title: string;
  cluster: ClusterCategory; // From Session 2
  shortDescription: string;
  source: 'session2' | 'user_added' | 'recommended';
}

export interface PersonalityFitScore {
  careerId: string;
  discFit: number;        // 0-100
  typeFinderFit?: number; // 0-100 (if available)
  overallFit: number;     // 0-100 (weighted average)
  reasoning: string;
  strengths: string[];    // Why this is a good fit
  considerations: string[]; // Potential challenges
  traitFits: Record<DISCTrait, number>; // Individual trait fit scores
}

export interface CareerMatch {
  sessionId: string;
  createdAt: Date;
  personalityProfile: CombinedPersonalityProfile;
  selectedCareers: CareerForMatching[];
  fitScores: PersonalityFitScore[];
  topMatches: CareerForMatching[]; // Top 3 best fits
  recommendations: CareerRecommendation[];
  insights: MatchingInsight[];
  userRatings: Record<string, number>; // careerId -> rating (1-5)
}

export interface CareerRecommendation {
  careerId: string;
  careerTitle: string;
  reason: string;
  discAlignment: string; // e.g., "Your high D trait aligns with..."
  typeFinderAlignment?: string;
  nextSteps: string[];
}

export interface MatchingInsight {
  type: 'strength' | 'consideration' | 'growth_area';
  title: string;
  description: string;
  relatedCareers: string[]; // Career IDs
}

// Matching criteria from data files
export interface PersonalityCareerCriteria {
  careerTitle: string;
  cluster: ClusterCategory;
  discTraits: {
    primary: DISCTrait[];   // Required primary traits
    secondary?: DISCTrait[]; // Helpful secondary traits
    avoid?: DISCTrait[];     // Traits that may struggle
  };
  workEnvironment: {
    pace: 'fast' | 'moderate' | 'steady';
    structure: 'high' | 'moderate' | 'low';
    socialLevel: 'high' | 'moderate' | 'low';
    autonomy: 'high' | 'moderate' | 'low';
  };
  keyTraits: string[];
  reasoning: Record<string, string>; // e.g., "high_dominance": "Your dominance helps..."
  considerations: Record<string, string>; // e.g., "low_influence": "May struggle with..."
}

// Storage Types
export interface StoredCareerMatchData {
  data: CareerMatch;
  version: string;
  expiry: number;
}
