// lib/disc-utils.ts

import {
  DISCTrait,
  DISCScore,
  DISCProfile,
  TraitAnalysis,
  DISCQuizQuestion,
  TraitData,
  ProfileTypeData,
  StoredDISCData
} from '@/types/disc-personality';
import discTraitsData from '@/data/disc-traits.json';
import discQuizData from '@/data/disc-quiz.json';

const STORAGE_KEY = 'ascend_disc_explorer_v1';
const EXPIRY_DAYS = 90;

// Get trait level (high, moderate, low) based on score
export function getTraitLevel(score: number): 'low' | 'moderate' | 'high' {
  if (score >= 70) return 'high';
  if (score >= 40) return 'moderate';
  return 'low';
}

// Get trait icon
export function getTraitIcon(trait: DISCTrait): string {
  const traitData = discTraitsData.traits[trait];
  return traitData?.icon || '⭐';
}

// Get trait color
export function getTraitColor(trait: DISCTrait): string {
  const traitData = discTraitsData.traits[trait];
  return traitData?.color || '#3B82F6';
}

// Get trait short description
export function getTraitShortDescription(trait: DISCTrait): string {
  const traitData = discTraitsData.traits[trait];
  return traitData?.shortDescription || '';
}

// Get trait name
export function getTraitName(trait: DISCTrait): string {
  const traitData = discTraitsData.traits[trait];
  return traitData?.name || trait;
}

// Determine dominant traits (scores >= 60)
export function getDominantTraits(scores: DISCScore): DISCTrait[] {
  const traits: DISCTrait[] = ['dominance', 'influence', 'steadiness', 'conscientiousness'];
  const dominant = traits.filter(trait => scores[trait] >= 60);

  // If no traits >= 60, take the top 2
  if (dominant.length === 0) {
    return traits
      .sort((a, b) => scores[b] - scores[a])
      .slice(0, 2);
  }

  return dominant;
}

// Determine profile type based on scores
export function determineProfileType(scores: DISCScore): string {
  const { dominance, influence, steadiness, conscientiousness } = scores;
  const profileTypes = discTraitsData.profileTypes as Record<string, ProfileTypeData>;

  // Check for single dominant trait (>= 70, others < 70)
  if (dominance >= 70 && influence < 70 && steadiness < 70 && conscientiousness < 70) {
    return profileTypes.D_dominant.name;
  }
  if (influence >= 70 && dominance < 70 && steadiness < 70 && conscientiousness < 70) {
    return profileTypes.I_dominant.name;
  }
  if (steadiness >= 70 && dominance < 70 && influence < 70 && conscientiousness < 70) {
    return profileTypes.S_dominant.name;
  }
  if (conscientiousness >= 70 && dominance < 70 && influence < 70 && steadiness < 70) {
    return profileTypes.C_dominant.name;
  }

  // Check for blended profiles
  if (dominance >= 60 && influence >= 60) {
    return profileTypes.DI_blend.name;
  }
  if (dominance >= 60 && conscientiousness >= 60) {
    return profileTypes.DC_blend.name;
  }
  if (influence >= 60 && steadiness >= 60) {
    return profileTypes.IS_blend.name;
  }
  if (steadiness >= 60 && conscientiousness >= 60) {
    return profileTypes.SC_blend.name;
  }

  // Check for balanced profile (all between 40-70)
  if (
    dominance >= 40 && dominance <= 70 &&
    influence >= 40 && influence <= 70 &&
    steadiness >= 40 && steadiness <= 70 &&
    conscientiousness >= 40 && conscientiousness <= 70
  ) {
    return profileTypes.balanced.name;
  }

  // Default: use highest scoring trait
  const traits: DISCTrait[] = ['dominance', 'influence', 'steadiness', 'conscientiousness'];
  const highest = traits.reduce((a, b) => scores[a] > scores[b] ? a : b);

  switch (highest) {
    case 'dominance': return profileTypes.D_dominant.name;
    case 'influence': return profileTypes.I_dominant.name;
    case 'steadiness': return profileTypes.S_dominant.name;
    case 'conscientiousness': return profileTypes.C_dominant.name;
    default: return profileTypes.balanced.name;
  }
}

// Get profile type description
export function getProfileTypeDescription(profileType: string): string {
  const profileTypes = discTraitsData.profileTypes as Record<string, ProfileTypeData>;
  const entry = Object.values(profileTypes).find(p => p.name === profileType);
  return entry?.description || '';
}

// Analyze a single trait
export function analyzeTrait(trait: DISCTrait, score: number): TraitAnalysis {
  const traitData = discTraitsData.traits[trait] as TraitData;
  const level = getTraitLevel(score);
  const levelData = traitData.levels[level];

  return {
    trait,
    score,
    level,
    description: levelData.description,
    strengths: levelData.strengths,
    challenges: levelData.challenges,
    workPreferences: levelData.workPreferences,
    communicationStyle: levelData.communicationStyle
  };
}

// Calculate DISC scores from quiz answers
export function calculateQuizScores(answers: number[]): DISCScore {
  const questions = discQuizData.questions as DISCQuizQuestion[];

  const totals = {
    dominance: 0,
    influence: 0,
    steadiness: 0,
    conscientiousness: 0
  };

  const maxScores = {
    dominance: 0,
    influence: 0,
    steadiness: 0,
    conscientiousness: 0
  };

  answers.forEach((answerIndex, questionIndex) => {
    if (questionIndex < questions.length && answerIndex !== undefined) {
      const question = questions[questionIndex];
      const option = question.options[answerIndex];

      if (option) {
        totals.dominance += option.weights.dominance;
        totals.influence += option.weights.influence;
        totals.steadiness += option.weights.steadiness;
        totals.conscientiousness += option.weights.conscientiousness;
      }
    }

    // Calculate max possible scores (assuming max weight of 3 per question)
    maxScores.dominance += 3;
    maxScores.influence += 3;
    maxScores.steadiness += 3;
    maxScores.conscientiousness += 3;
  });

  // Convert to 0-100 scale
  return {
    dominance: Math.round((totals.dominance / maxScores.dominance) * 100),
    influence: Math.round((totals.influence / maxScores.influence) * 100),
    steadiness: Math.round((totals.steadiness / maxScores.steadiness) * 100),
    conscientiousness: Math.round((totals.conscientiousness / maxScores.conscientiousness) * 100)
  };
}

// Generate work styles based on DISC profile
export function generateWorkStyles(scores: DISCScore): any[] {
  const workStyles = [];

  // Add work styles based on dominant traits
  if (scores.dominance >= 60) {
    workStyles.push({
      name: 'Results-Driven',
      description: 'Focused on achieving goals and making quick decisions',
      fitScore: scores.dominance,
      characteristics: ['Action-oriented', 'Competitive', 'Direct communication']
    });
  }

  if (scores.influence >= 60) {
    workStyles.push({
      name: 'Collaborative',
      description: 'Thrives in team environments and enjoys social interaction',
      fitScore: scores.influence,
      characteristics: ['Team-oriented', 'Persuasive', 'Enthusiastic']
    });
  }

  if (scores.steadiness >= 60) {
    workStyles.push({
      name: 'Supportive',
      description: 'Values stability, consistency, and helping others',
      fitScore: scores.steadiness,
      characteristics: ['Patient', 'Reliable', 'Calm under pressure']
    });
  }

  if (scores.conscientiousness >= 60) {
    workStyles.push({
      name: 'Analytical',
      description: 'Detail-oriented and focused on quality and accuracy',
      fitScore: scores.conscientiousness,
      characteristics: ['Systematic', 'Quality-focused', 'Thorough']
    });
  }

  return workStyles;
}

// Generate ideal work environments
export function generateIdealEnvironments(scores: DISCScore): any[] {
  const environments = [];

  // Fast-paced environment (high D or low S)
  if (scores.dominance >= 60 || scores.steadiness <= 40) {
    environments.push({
      type: 'Fast-Paced & Dynamic',
      description: 'Quick decisions, varied tasks, and constant challenges',
      fitScore: Math.max(scores.dominance, 100 - scores.steadiness),
      sampleRoles: ['Sales Executive', 'Emergency Response', 'Startup Founder']
    });
  }

  // Collaborative environment (high I)
  if (scores.influence >= 60) {
    environments.push({
      type: 'Collaborative & Social',
      description: 'Team-based work with lots of interaction and relationship building',
      fitScore: scores.influence,
      sampleRoles: ['Teacher', 'HR Specialist', 'Marketing Manager']
    });
  }

  // Stable environment (high S)
  if (scores.steadiness >= 60) {
    environments.push({
      type: 'Stable & Predictable',
      description: 'Consistent routines, clear expectations, and supportive culture',
      fitScore: scores.steadiness,
      sampleRoles: ['Nurse', 'Customer Service', 'Administrative Assistant']
    });
  }

  // Structured environment (high C)
  if (scores.conscientiousness >= 60) {
    environments.push({
      type: 'Structured & Detail-Oriented',
      description: 'Clear standards, systematic processes, and focus on quality',
      fitScore: scores.conscientiousness,
      sampleRoles: ['Engineer', 'Accountant', 'Quality Analyst']
    });
  }

  return environments;
}

// Save DISC profile to localStorage
export function saveDISCProfile(profile: DISCProfile): void {
  try {
    const expiry = Date.now() + (EXPIRY_DAYS * 24 * 60 * 60 * 1000);
    const stored: StoredDISCData = {
      data: profile,
      version: '1.0',
      expiry
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch (error) {
    console.error('Failed to save DISC profile:', error);
  }
}

// Load DISC profile from localStorage
export function loadDISCProfile(): DISCProfile | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed: StoredDISCData = JSON.parse(stored);

    // Check expiry
    if (parsed.expiry && Date.now() > parsed.expiry) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    // Convert date strings back to Date objects
    if (parsed.data.createdAt) {
      parsed.data.createdAt = new Date(parsed.data.createdAt);
    }

    return parsed.data;
  } catch (error) {
    console.error('Failed to load DISC profile:', error);
    return null;
  }
}

// Clear DISC profile from localStorage
export function clearDISCProfile(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear DISC profile:', error);
  }
}

// Generate session ID
export function generateSessionId(): string {
  return `disc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
