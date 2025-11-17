import type { Badge } from '@/types/career-clusters';

export interface BadgeCriteria {
  id: string;
  name: string;
  description: string;
  icon: string;
  checkEarned: (context: any) => boolean;
}

export const CLUSTER_BADGES: BadgeCriteria[] = [
  {
    id: 'explorer',
    name: 'Explorer',
    description: 'Viewed all 16 career clusters',
    icon: '🔍',
    checkEarned: (ctx) => ctx.exploredClusters?.length >= 16
  },
  {
    id: 'connector',
    name: 'Connector',
    description: 'Found 3+ clusters with high match scores',
    icon: '🔗',
    checkEarned: (ctx) => {
      if (!ctx.matchScores) return false;
      const highMatches = Object.values(ctx.matchScores).filter(
        (score: any) => score >= 70
      );
      return highMatches.length >= 3;
    }
  },
  {
    id: 'decision_maker',
    name: 'Decision Maker',
    description: 'Selected top 3 clusters with reasoning',
    icon: '🎯',
    checkEarned: (ctx) => ctx.topThreeSelections?.length === 3
  },
  {
    id: 'career_curious',
    name: 'Career Curious',
    description: 'Explored 10+ sample careers in detail',
    icon: '💼',
    checkEarned: (ctx) => (ctx.careersViewed || 0) >= 10
  }
];

export function checkAndAwardBadges(
  context: any,
  currentBadges: Badge[]
): Badge[] {
  const newBadges: Badge[] = [];
  const earnedIds = new Set(currentBadges.map(b => b.id));

  CLUSTER_BADGES.forEach((criteria) => {
    if (!earnedIds.has(criteria.id) && criteria.checkEarned(context)) {
      newBadges.push({
        id: criteria.id,
        name: criteria.name,
        description: criteria.description,
        icon: criteria.icon,
        earnedAt: new Date(),
        criteria: criteria.description
      });
    }
  });

  return newBadges;
}
