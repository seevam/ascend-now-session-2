import LZString from 'lz-string';
import type { InterestCategory, ClusterCategory, CareerCluster } from '@/types/career-clusters';

// Session data types
export interface Session1Data {
  topThreeInterests: InterestCategory[];
  allScores: Record<InterestCategory, number>;
}

export interface Session2ClusterData {
  topThreeClusters: ClusterCategory[];
  clusterReasoning: Record<ClusterCategory, string>;
}

// Load Session 1 data
export function loadSession1Data(): Session1Data | null {
  if (typeof window === 'undefined') return null;

  try {
    // Try localStorage first
    const stored = localStorage.getItem('ascend_interest_quest_v1');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.data?.finalResults) {
        return {
          topThreeInterests: parsed.data.finalResults.topThree.map(
            (t: any) => t.category
          ),
          allScores: parsed.data.finalResults.allScores
        };
      }
    }

    // Try URL parameter
    const params = new URLSearchParams(window.location.search);
    const urlData = params.get('session1');
    if (urlData) {
      const decompressed = LZString.decompressFromEncodedURIComponent(urlData);
      if (decompressed) {
        return JSON.parse(decompressed);
      }
    }

    return null;
  } catch (error) {
    console.error('Failed to load Session 1 data:', error);
    return null;
  }
}

// Calculate cluster match scores based on Session 1 interests
export function calculateClusterMatchScores(
  session1Data: Session1Data,
  clusters: CareerCluster[]
): Record<ClusterCategory, number> {
  const matchScores: Record<string, number> = {};

  clusters.forEach((cluster) => {
    let totalScore = 0;
    let matchCount = 0;

    // Check which Session 1 interests align with this cluster
    cluster.relatedInterests.forEach((interest) => {
      if (session1Data.allScores[interest]) {
        totalScore += session1Data.allScores[interest];
        matchCount++;
      }
    });

    // Calculate average match score
    matchScores[cluster.id] = matchCount > 0
      ? Math.round(totalScore / matchCount)
      : 0;
  });

  return matchScores as Record<ClusterCategory, number>;
}

// Load Session 2 cluster data (for Activity 4)
export function loadSession2ClusterData(): Session2ClusterData | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem('ascend_career_clusters_v1');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.data?.topThreeSelections) {
        return {
          topThreeClusters: parsed.data.topThreeSelections.map(
            (s: any) => s.cluster
          ),
          clusterReasoning: parsed.data.topThreeSelections.reduce(
            (acc: any, s: any) => {
              acc[s.cluster] = s.reasoning;
              return acc;
            },
            {}
          )
        };
      }
    }
    return null;
  } catch (error) {
    console.error('Failed to load Session 2 cluster data:', error);
    return null;
  }
}

// Generate shareable URL
export function generateShareableURL(data: any, activityPath: string): string {
  if (typeof window === 'undefined') return '';

  const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(data));
  const baseUrl = window.location.origin;
  return `${baseUrl}${activityPath}/view?data=${compressed}`;
}

// Parse shared URL data
export function parseSharedData(encodedData: string): any | null {
  try {
    const decompressed = LZString.decompressFromEncodedURIComponent(encodedData);
    if (decompressed) {
      return JSON.parse(decompressed);
    }
    return null;
  } catch (error) {
    console.error('Failed to parse shared data:', error);
    return null;
  }
}
