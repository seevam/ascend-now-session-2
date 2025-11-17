import type { GameScore, CardPlacement, ConceptType, ScoreRank } from '@/types/career-concepts';

export function calculateGameScore(
  placements: CardPlacement[],
  totalTimeMinutes: number
): GameScore {
  const totalCards = placements.length;
  const correctPlacements = placements.filter(p => p.isCorrect).length;
  const accuracy = totalCards > 0 ? (correctPlacements / totalCards) * 100 : 0;

  // Base score: 10 points per correct placement
  const baseScore = correctPlacements * 10;

  // Time bonus: faster completion = more points (max 100 bonus)
  const timeBonus = Math.max(0, Math.floor(100 - totalTimeMinutes * 2));

  // Perfect category bonus: 20 points for each category with all correct
  const perfectCategoryBonus = calculatePerfectCategoryBonus(placements);

  const finalScore = baseScore + timeBonus + perfectCategoryBonus;
  const rank = assignRank(accuracy);

  return {
    totalCards,
    correctPlacements,
    accuracy: Math.round(accuracy),
    timeBonus,
    perfectCategoryBonus,
    finalScore,
    rank
  };
}

function calculatePerfectCategoryBonus(placements: CardPlacement[]): number {
  const categoryGroups: Record<ConceptType, CardPlacement[]> = {
    job: [],
    career: [],
    vocation: [],
    passion: [],
    hobby: []
  };

  placements.forEach(p => {
    if (categoryGroups[p.correctCategory]) {
      categoryGroups[p.correctCategory].push(p);
    }
  });

  let perfectCategories = 0;
  Object.values(categoryGroups).forEach(group => {
    if (group.length > 0 && group.every(p => p.isCorrect)) {
      perfectCategories++;
    }
  });

  return perfectCategories * 20;
}

function assignRank(accuracy: number): ScoreRank {
  if (accuracy >= 96) return 'Master Navigator';
  if (accuracy >= 81) return 'Career Expert';
  if (accuracy >= 61) return 'Path Finder';
  if (accuracy >= 41) return 'Career Learner';
  return 'Concept Explorer';
}

export function generateInsights(placements: CardPlacement[]): any[] {
  const insights: any[] = [];

  // Calculate category accuracy
  const categoryAccuracy: Record<ConceptType, { correct: number; total: number }> = {
    job: { correct: 0, total: 0 },
    career: { correct: 0, total: 0 },
    vocation: { correct: 0, total: 0 },
    passion: { correct: 0, total: 0 },
    hobby: { correct: 0, total: 0 }
  };

  placements.forEach(p => {
    categoryAccuracy[p.correctCategory].total++;
    if (p.isCorrect) {
      categoryAccuracy[p.correctCategory].correct++;
    }
  });

  // Generate insights based on performance
  Object.entries(categoryAccuracy).forEach(([category, stats]) => {
    if (stats.total > 0) {
      const accuracy = (stats.correct / stats.total) * 100;
      if (accuracy === 100) {
        insights.push({
          type: 'strength',
          message: `Perfect understanding of ${category}! You got all ${stats.total} ${category} cards correct.`,
          relatedCards: []
        });
      } else if (accuracy < 50) {
        insights.push({
          type: 'learning',
          message: `Consider reviewing the ${category} concept. You got ${stats.correct} out of ${stats.total} correct.`,
          relatedCards: []
        });
      }
    }
  });

  return insights;
}
