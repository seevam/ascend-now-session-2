'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  ClusterCategory,
  ClusterExploration,
  TopClusterSelection,
  Badge,
  InterestCategory,
  CareerCluster,
} from '@/types/career-clusters';
import { loadSession1Data, calculateClusterMatchScores } from '@/lib/session-data';
import { checkAndAwardBadges } from '@/lib/badge-system';
import careerClustersData from '@/data/career-clusters.json';

interface CareerClustersContextType {
  exploration: ClusterExploration;
  clusters: CareerCluster[];
  matchScores: Record<ClusterCategory, number>;
  exploreCluster: (clusterId: ClusterCategory) => void;
  favoriteCluster: (clusterId: ClusterCategory) => void;
  unfavoriteCluster: (clusterId: ClusterCategory) => void;
  viewCareer: () => void;
  setTopThreeSelections: (selections: TopClusterSelection[]) => void;
  completeActivity: () => void;
  saveProgress: () => void;
}

const CareerClustersContext = createContext<CareerClustersContextType | undefined>(undefined);

const STORAGE_KEY = 'ascend_career_clusters_v1';

export function CareerClustersProvider({ children }: { children: React.ReactNode }) {
  const [exploration, setExploration] = useState<ClusterExploration>(() => {
    // Initialize from localStorage or create new
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          return {
            ...parsed.data,
            startedAt: new Date(parsed.data.startedAt),
            completedAt: parsed.data.completedAt ? new Date(parsed.data.completedAt) : null,
            badges: parsed.data.badges.map((b: any) => ({
              ...b,
              earnedAt: new Date(b.earnedAt)
            }))
          };
        } catch (e) {
          console.error('Failed to parse stored data:', e);
        }
      }
    }

    // Create new exploration
    const session1Data = loadSession1Data();
    return {
      sessionId: `cluster_${Date.now()}`,
      startedAt: new Date(),
      importedFromSession1: !!session1Data,
      session1Interests: session1Data?.topThreeInterests,
      exploredClusters: [],
      favoritedClusters: [],
      topThreeSelections: [],
      badges: [],
      careersViewed: 0,
      completedAt: null,
      matchScores: session1Data
        ? calculateClusterMatchScores(session1Data, careerClustersData.clusters as CareerCluster[])
        : undefined
    };
  });

  const [clusters] = useState<CareerCluster[]>(careerClustersData.clusters as CareerCluster[]);
  const [matchScores] = useState<Record<ClusterCategory, number>>(
    exploration.matchScores || ({} as Record<ClusterCategory, number>)
  );

  // Save to localStorage whenever exploration changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const dataToStore = {
        data: exploration,
        version: '1.0',
        expiry: Date.now() + (90 * 24 * 60 * 60 * 1000) // 90 days
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
    }
  }, [exploration]);

  const exploreCluster = (clusterId: ClusterCategory) => {
    setExploration(prev => {
      if (prev.exploredClusters.includes(clusterId)) {
        return prev;
      }

      const newExploredClusters = [...prev.exploredClusters, clusterId];
      const newBadges = checkAndAwardBadges(
        { ...prev, exploredClusters: newExploredClusters },
        prev.badges
      );

      return {
        ...prev,
        exploredClusters: newExploredClusters,
        badges: [...prev.badges, ...newBadges]
      };
    });
  };

  const favoriteCluster = (clusterId: ClusterCategory) => {
    setExploration(prev => {
      if (prev.favoritedClusters.includes(clusterId)) {
        return prev;
      }
      return {
        ...prev,
        favoritedClusters: [...prev.favoritedClusters, clusterId]
      };
    });
  };

  const unfavoriteCluster = (clusterId: ClusterCategory) => {
    setExploration(prev => ({
      ...prev,
      favoritedClusters: prev.favoritedClusters.filter(id => id !== clusterId)
    }));
  };

  const viewCareer = () => {
    setExploration(prev => {
      const newCareersViewed = prev.careersViewed + 1;
      const newBadges = checkAndAwardBadges(
        { ...prev, careersViewed: newCareersViewed },
        prev.badges
      );

      return {
        ...prev,
        careersViewed: newCareersViewed,
        badges: [...prev.badges, ...newBadges]
      };
    });
  };

  const setTopThreeSelections = (selections: TopClusterSelection[]) => {
    setExploration(prev => {
      const newBadges = checkAndAwardBadges(
        { ...prev, topThreeSelections: selections },
        prev.badges
      );

      return {
        ...prev,
        topThreeSelections: selections,
        badges: [...prev.badges, ...newBadges]
      };
    });
  };

  const completeActivity = () => {
    setExploration(prev => ({
      ...prev,
      completedAt: new Date()
    }));
  };

  const saveProgress = () => {
    // Already auto-saved via useEffect, but can be called manually if needed
    console.log('Progress saved');
  };

  return (
    <CareerClustersContext.Provider
      value={{
        exploration,
        clusters,
        matchScores,
        exploreCluster,
        favoriteCluster,
        unfavoriteCluster,
        viewCareer,
        setTopThreeSelections,
        completeActivity,
        saveProgress
      }}
    >
      {children}
    </CareerClustersContext.Provider>
  );
}

export function useCareerClusters() {
  const context = useContext(CareerClustersContext);
  if (context === undefined) {
    throw new Error('useCareerClusters must be used within a CareerClustersProvider');
  }
  return context;
}
