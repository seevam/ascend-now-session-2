// lib/matching-algorithm.ts

import {
  DISCScore,
  DISCTrait,
  DISCProfile,
  CombinedPersonalityProfile
} from '@/types/disc-personality';
import {
  CareerForMatching,
  PersonalityFitScore,
  PersonalityCareerCriteria,
  CareerRecommendation,
  MatchingInsight
} from '@/types/career-matching';
import careerMapData from '@/data/personality-career-map.json';

// Calculate fit score for a single DISC trait
function calculateTraitFit(
  score: number,
  traitRole: 'primary' | 'secondary' | 'neutral' | 'avoid'
): number {
  switch (traitRole) {
    case 'primary':
      // Primary trait: higher score = better fit
      return score;
    case 'secondary':
      // Secondary trait: moderate bonus
      return 50 + (score * 0.3);
    case 'avoid':
      // Avoid trait: lower score = better fit
      return 100 - score;
    case 'neutral':
    default:
      // Neutral trait: scores near 50 are best
      return 100 - Math.abs(score - 50);
  }
}

// Determine trait role in career
function getTraitRole(
  trait: DISCTrait,
  criteria: PersonalityCareerCriteria
): 'primary' | 'secondary' | 'neutral' | 'avoid' {
  if (criteria.discTraits.primary.includes(trait)) return 'primary';
  if (criteria.discTraits.secondary?.includes(trait)) return 'secondary';
  if (criteria.discTraits.avoid?.includes(trait)) return 'avoid';
  return 'neutral';
}

// Calculate DISC fit for a career
export function calculateDISCFit(
  career: CareerForMatching,
  discProfile: DISCProfile
): PersonalityFitScore {
  const careerData = careerMapData.careerCriteria as Record<string, PersonalityCareerCriteria>;
  const criteria = Object.values(careerData).find(c => c.careerTitle === career.title);

  if (!criteria) {
    // If no criteria found, return moderate fit
    return {
      careerId: career.id,
      discFit: 50,
      overallFit: 50,
      reasoning: 'No specific personality criteria available for this career.',
      strengths: [],
      considerations: [],
      traitFits: {
        dominance: 50,
        influence: 50,
        steadiness: 50,
        conscientiousness: 50
      }
    };
  }

  const scores = discProfile.scores;
  const traitFits: Record<DISCTrait, number> = {} as Record<DISCTrait, number>;

  // Calculate fit for each trait
  const traits: DISCTrait[] = ['dominance', 'influence', 'steadiness', 'conscientiousness'];
  traits.forEach(trait => {
    const role = getTraitRole(trait, criteria);
    traitFits[trait] = calculateTraitFit(scores[trait], role);
  });

  // Calculate weighted overall fit
  // Primary traits count for 40% each, secondary 20%, others 10%
  let weightedSum = 0;
  let totalWeight = 0;

  traits.forEach(trait => {
    const role = getTraitRole(trait, criteria);
    let weight = 10; // neutral

    if (role === 'primary') weight = 40;
    else if (role === 'secondary') weight = 20;
    else if (role === 'avoid') weight = 30; // important to avoid

    weightedSum += traitFits[trait] * weight;
    totalWeight += weight;
  });

  const overallFit = Math.round(weightedSum / totalWeight);

  // Generate reasoning
  const reasoning = generateReasoning(scores, criteria, discProfile.dominantTraits);

  // Generate strengths and considerations
  const { strengths, considerations } = generateStrengthsAndConsiderations(
    scores,
    criteria,
    discProfile.dominantTraits
  );

  return {
    careerId: career.id,
    discFit: overallFit,
    overallFit,
    reasoning,
    strengths,
    considerations,
    traitFits
  };
}

// Generate reasoning text
function generateReasoning(
  scores: DISCScore,
  criteria: PersonalityCareerCriteria,
  dominantTraits: DISCTrait[]
): string {
  const reasoningParts: string[] = [];

  // Check each dominant trait
  dominantTraits.forEach(trait => {
    const key = `high_${trait}`;
    if (criteria.reasoning[key]) {
      reasoningParts.push(criteria.reasoning[key]);
    }
  });

  if (reasoningParts.length === 0) {
    return 'Your personality profile shows potential for this career.';
  }

  return reasoningParts.join(' ');
}

// Generate strengths and considerations
function generateStrengthsAndConsiderations(
  scores: DISCScore,
  criteria: PersonalityCareerCriteria,
  dominantTraits: DISCTrait[]
): { strengths: string[]; considerations: string[] } {
  const strengths: string[] = [];
  const considerations: string[] = [];

  // Check if dominant traits are primary for this career
  dominantTraits.forEach(trait => {
    if (criteria.discTraits.primary.includes(trait)) {
      strengths.push(`Your high ${trait} is a primary fit for this career`);
    }
  });

  // Check if any avoid traits are high
  criteria.discTraits.avoid?.forEach(trait => {
    if (scores[trait] >= 60) {
      considerations.push(`Your high ${trait} may present challenges in this role`);
    }
  });

  // Check if primary traits are low
  criteria.discTraits.primary.forEach(trait => {
    if (scores[trait] < 40) {
      considerations.push(`This role typically requires higher ${trait} than your profile shows`);
    }
  });

  // Add work environment considerations
  const { pace, structure, socialLevel, autonomy } = criteria.workEnvironment;

  if (pace === 'fast' && scores.steadiness >= 70) {
    considerations.push('The fast pace may be challenging for your preference for stability');
  }

  if (socialLevel === 'high' && scores.influence < 40) {
    considerations.push('This role requires significant social interaction');
  }

  if (structure === 'low' && scores.conscientiousness >= 70) {
    considerations.push('The low structure may conflict with your preference for clear systems');
  }

  // If no specific strengths found, add generic ones
  if (strengths.length === 0) {
    strengths.push('Your balanced personality profile offers flexibility in this role');
  }

  return { strengths, considerations };
}

// Calculate all career matches
export function calculateAllMatches(
  careers: CareerForMatching[],
  personalityProfile: CombinedPersonalityProfile
): PersonalityFitScore[] {
  return careers.map(career => calculateDISCFit(career, personalityProfile.disc));
}

// Get top N matches
export function getTopMatches(
  fitScores: PersonalityFitScore[],
  n: number = 3
): PersonalityFitScore[] {
  return [...fitScores]
    .sort((a, b) => b.overallFit - a.overallFit)
    .slice(0, n);
}

// Generate recommendations based on fit scores
export function generateRecommendations(
  fitScores: PersonalityFitScore[],
  careers: CareerForMatching[],
  discProfile: DISCProfile
): CareerRecommendation[] {
  const recommendations: CareerRecommendation[] = [];

  // Get top 3 matches
  const topMatches = getTopMatches(fitScores, 3);

  topMatches.forEach((fitScore, index) => {
    const career = careers.find(c => c.id === fitScore.careerId);
    if (!career) return;

    const careerData = careerMapData.careerCriteria as Record<string, PersonalityCareerCriteria>;
    const criteria = Object.values(careerData).find(c => c.careerTitle === career.title);

    if (!criteria) return;

    // Generate next steps
    const nextSteps = generateNextSteps(career, fitScore, criteria);

    recommendations.push({
      careerId: career.id,
      careerTitle: career.title,
      reason: `This career ranks #${index + 1} for your personality profile with a ${Math.round(fitScore.overallFit)}% fit.`,
      discAlignment: fitScore.reasoning,
      nextSteps
    });
  });

  return recommendations;
}

// Generate next steps for a career
function generateNextSteps(
  career: CareerForMatching,
  fitScore: PersonalityFitScore,
  criteria: PersonalityCareerCriteria
): string[] {
  const steps: string[] = [];

  steps.push(`Research ${career.title} roles in the ${career.cluster.replace(/_/g, ' ')} industry`);
  steps.push(`Connect with professionals working as ${career.title}s on LinkedIn`);
  steps.push(`Look for internships or entry-level positions in ${career.title}`);

  // Add skill development based on considerations
  if (fitScore.considerations.length > 0) {
    steps.push('Consider developing skills in areas where your profile shows growth opportunities');
  }

  steps.push(`Take online courses or certifications related to ${career.title}`);

  return steps;
}

// Generate matching insights
export function generateMatchingInsights(
  fitScores: PersonalityFitScore[],
  discProfile: DISCProfile
): MatchingInsight[] {
  const insights: MatchingInsight[] = [];

  // Analyze overall fit distribution
  const avgFit = fitScores.reduce((sum, score) => sum + score.overallFit, 0) / fitScores.length;

  if (avgFit >= 70) {
    insights.push({
      type: 'strength',
      title: 'Strong Overall Alignment',
      description: 'Your personality profile shows strong fit across multiple careers, giving you flexibility in career choice.',
      relatedCareers: fitScores.filter(s => s.overallFit >= 70).map(s => s.careerId)
    });
  }

  // Analyze dominant trait patterns
  discProfile.dominantTraits.forEach(trait => {
    const generalRules = careerMapData.generalRules as any;
    const traitKey = `high_${trait.charAt(0).toUpperCase()}` as 'high_D_careers' | 'high_I_careers' | 'high_S_careers' | 'high_C_careers';
    const traitRules = generalRules[traitKey];

    if (traitRules) {
      insights.push({
        type: 'strength',
        title: `Your ${trait} Strength`,
        description: `Your high ${trait} trait aligns well with careers in: ${traitRules.bestFit.slice(0, 3).join(', ')}`,
        relatedCareers: []
      });
    }
  });

  // Identify growth areas
  const traits: DISCTrait[] = ['dominance', 'influence', 'steadiness', 'conscientiousness'];
  const lowTraits = traits.filter(t => discProfile.scores[t] < 40);

  lowTraits.forEach(trait => {
    insights.push({
      type: 'consideration',
      title: `Consider Developing ${trait}`,
      description: `Some careers may require stronger ${trait}. Consider if you want to develop this trait or focus on careers that don't emphasize it.`,
      relatedCareers: []
    });
  });

  return insights;
}

// AI suggestion text for matching interface
export function getAISuggestion(
  career: CareerForMatching,
  discProfile: DISCProfile
): string {
  const fitScore = calculateDISCFit(career, discProfile);

  if (fitScore.overallFit >= 80) {
    return `Excellent match! ${fitScore.reasoning.split('.')[0]}.`;
  } else if (fitScore.overallFit >= 60) {
    return `Good fit! ${fitScore.reasoning.split('.')[0]}.`;
  } else if (fitScore.overallFit >= 40) {
    return `Moderate fit. ${fitScore.considerations[0] || 'Consider your personal interests and values.'}.`;
  } else {
    return `Lower fit. ${fitScore.considerations[0] || 'This career may not align strongly with your personality profile.'}.`;
  }
}
