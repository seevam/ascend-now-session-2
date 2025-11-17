'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useCareerClusters } from '@/contexts/career-clusters-context';
import ClusterDetailModal from './cluster-detail-modal';
import type { ClusterCategory } from '@/types/career-clusters';

export default function ClusterExplorer() {
  const router = useRouter();
  const {
    exploration,
    clusters,
    matchScores,
    exploreCluster,
    favoriteCluster,
    unfavoriteCluster
  } = useCareerClusters();

  const [selectedCluster, setSelectedCluster] = useState<ClusterCategory | null>(null);

  const handleClusterClick = (clusterId: ClusterCategory) => {
    exploreCluster(clusterId);
    setSelectedCluster(clusterId);
  };

  const handleFavoriteToggle = (clusterId: ClusterCategory) => {
    if (exploration.favoritedClusters.includes(clusterId)) {
      unfavoriteCluster(clusterId);
    } else {
      favoriteCluster(clusterId);
    }
  };

  const progressPercentage = (exploration.exploredClusters.length / 16) * 100;
  const favoritesPercentage = (exploration.favoritedClusters.length / 3) * 100;
  const canSelectTopThree = exploration.favoritedClusters.length >= 3;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
                className="text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-bold text-white">Career Cluster Navigator</h1>
                <p className="text-sm text-blue-200">Explore 16 career pathways</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content Area */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {clusters.map((cluster) => {
                const isExplored = exploration.exploredClusters.includes(cluster.id);
                const isFavorited = exploration.favoritedClusters.includes(cluster.id);
                const matchScore = matchScores[cluster.id] || 0;

                return (
                  <Card
                    key={cluster.id}
                    className={`p-4 cursor-pointer transition-all hover:scale-105 hover:shadow-lg relative ${
                      isExplored ? 'bg-blue-50 border-blue-200' : 'bg-white'
                    }`}
                    onClick={() => handleClusterClick(cluster.id)}
                  >
                    {matchScore > 0 && (
                      <Badge
                        className="absolute top-2 right-2 bg-purple-500"
                        variant="default"
                      >
                        {matchScore}% match
                      </Badge>
                    )}

                    <div className="text-center">
                      <div className="text-4xl mb-2">{cluster.icon}</div>
                      <h3 className="font-semibold text-sm mb-2 line-clamp-2 min-h-[2.5rem]">
                        {cluster.name}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                        {cluster.shortDescription}
                      </p>

                      <Button
                        size="sm"
                        variant={isFavorited ? 'default' : 'outline'}
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFavoriteToggle(cluster.id);
                        }}
                      >
                        <Star
                          className={`w-3 h-3 mr-1 ${isFavorited ? 'fill-current' : ''}`}
                        />
                        {isFavorited ? 'Favorited' : 'Favorite'}
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80 space-y-4">
            <Card className="p-6 bg-white/95 backdrop-blur">
              <h3 className="font-bold text-lg mb-4">Your Progress</h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Explored</span>
                    <span className="font-semibold">
                      {exploration.exploredClusters.length}/16
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Favorites</span>
                    <span className="font-semibold">
                      {exploration.favoritedClusters.length}/3+
                    </span>
                  </div>
                  <Progress value={Math.min(favoritesPercentage, 100)} className="h-2" />
                </div>
              </div>

              {exploration.badges.length > 0 && (
                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-semibold text-sm mb-3">Badges Earned</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {exploration.badges.map((badge) => (
                      <div
                        key={badge.id}
                        className="text-center"
                        title={badge.description}
                      >
                        <div className="text-2xl mb-1">{badge.icon}</div>
                        <div className="text-xs text-gray-600">{badge.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button
                className="w-full mt-6"
                disabled={!canSelectTopThree}
                onClick={() => router.push('/activities/career-clusters/results')}
              >
                {canSelectTopThree
                  ? 'Select My Top 3 →'
                  : `Favorite ${3 - exploration.favoritedClusters.length} more`}
              </Button>

              {!canSelectTopThree && (
                <p className="text-xs text-center text-gray-500 mt-2">
                  Favorite at least 3 clusters to continue
                </p>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Cluster Detail Modal */}
      {selectedCluster && (
        <ClusterDetailModal
          clusterId={selectedCluster}
          isOpen={!!selectedCluster}
          onClose={() => setSelectedCluster(null)}
        />
      )}
    </div>
  );
}
