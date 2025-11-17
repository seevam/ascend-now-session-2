// Career Cluster Types

export type ClusterCategory =
  | 'arts_av_communication'
  | 'business_management'
  | 'education_training'
  | 'finance'
  | 'government_public'
  | 'health_science'
  | 'hospitality_tourism'
  | 'human_services'
  | 'information_technology'
  | 'law_safety'
  | 'manufacturing'
  | 'marketing'
  | 'stem'
  | 'transportation'
  | 'agriculture'
  | 'architecture_construction';

export type InterestCategory =
  | 'arts_creativity'
  | 'stem_technology'
  | 'business_entrepreneurship'
  | 'health_wellness'
  | 'social_impact'
  | 'communication_media'
  | 'environment_nature'
  | 'leadership_management';

export interface CareerCluster {
  id: ClusterCategory;
  name: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  keywords: string[];
  relatedInterests: InterestCategory[];
  sampleCareers: SampleCareer[];
  workEnvironments: string[];
  typicalSkills: string[];
  educationPaths: string[];
  salaryRange?: string;
  growthOutlook?: string;
}

export interface SampleCareer {
  title: string;
  description: string;
  educationRequired: string;
  averageSalary?: string;
  dayInLife: string;
}

export interface ClusterMatch {
  cluster: ClusterCategory;
  matchScore: number;
  matchReason: string;
  fromInterests: InterestCategory[];
}

export interface ClusterExploration {
  sessionId: string;
  startedAt: Date;
  importedFromSession1: boolean;
  session1Interests?: InterestCategory[];
  exploredClusters: ClusterCategory[];
  favoritedClusters: ClusterCategory[];
  topThreeSelections: TopClusterSelection[];
  badges: Badge[];
  careersViewed: number;
  completedAt: Date | null;
  matchScores?: Record<ClusterCategory, number>;
}

export interface TopClusterSelection {
  rank: 1 | 2 | 3;
  cluster: ClusterCategory;
  reasoning: string;
  interestedCareers: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
  criteria: string;
}

export interface StoredClusterData {
  data: ClusterExploration;
  version: string;
  expiry: number;
}
