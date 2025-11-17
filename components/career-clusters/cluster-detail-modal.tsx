'use client';

import { useState } from 'react';
import { Star, TrendingUp, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { useCareerClusters } from '@/contexts/career-clusters-context';
import type { ClusterCategory } from '@/types/career-clusters';

interface Props {
  clusterId: ClusterCategory;
  isOpen: boolean;
  onClose: () => void;
}

export default function ClusterDetailModal({ clusterId, isOpen, onClose }: Props) {
  const { clusters, matchScores, exploration, favoriteCluster, unfavoriteCluster, viewCareer } =
    useCareerClusters();
  const [activeTab, setActiveTab] = useState('overview');

  const cluster = clusters.find((c) => c.id === clusterId);
  if (!cluster) return null;

  const isFavorited = exploration.favoritedClusters.includes(clusterId);
  const matchScore = matchScores[clusterId] || 0;

  const handleFavoriteToggle = () => {
    if (isFavorited) {
      unfavoriteCluster(clusterId);
    } else {
      favoriteCluster(clusterId);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <span className="text-5xl">{cluster.icon}</span>
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">{cluster.name}</DialogTitle>
              <DialogDescription className="text-base">
                {cluster.shortDescription}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="careers">Sample Careers</TabsTrigger>
            <TabsTrigger value="skills">Skills & Education</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-4">
            <div className="prose prose-sm max-w-none">
              <p className="whitespace-pre-line">{cluster.fullDescription}</p>
            </div>

            {matchScore > 0 && (
              <Alert className="bg-purple-50 border-purple-200">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <AlertTitle className="text-purple-900">
                  {matchScore}% Match with Your Interests
                </AlertTitle>
                <AlertDescription className="text-purple-800">
                  This cluster aligns with your {cluster.relatedInterests.join(', ')} interests.
                </AlertDescription>
              </Alert>
            )}

            {cluster.growthOutlook && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-1 text-blue-900">Job Market Outlook</h4>
                <p className="text-sm text-blue-800">{cluster.growthOutlook}</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="careers" className="space-y-4 mt-4">
            {cluster.sampleCareers.map((career, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                onClick={() => viewCareer()}
              >
                <h4 className="font-bold text-lg mb-2">{career.title}</h4>
                <p className="text-gray-700 mb-3">{career.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="font-semibold">Education:</span>
                    <p className="text-gray-600">{career.educationRequired}</p>
                  </div>
                  {career.averageSalary && (
                    <div>
                      <span className="font-semibold">Salary:</span>
                      <p className="text-gray-600">{career.averageSalary}</p>
                    </div>
                  )}
                </div>

                <div className="mt-3 bg-blue-50 p-3 rounded">
                  <span className="font-semibold text-sm text-blue-900">Day in the Life:</span>
                  <p className="text-sm text-blue-800 mt-1">{career.dayInLife}</p>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="skills" className="space-y-6 mt-4">
            <div>
              <h3 className="font-bold text-lg mb-3">Typical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {cluster.typicalSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-bold text-lg mb-3">Education Paths</h3>
              <ul className="space-y-2">
                {cluster.educationPaths.map((path, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-2">→</span>
                    <span className="text-gray-700">{path}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <div>
              <h3 className="font-bold text-lg mb-3">Work Environments</h3>
              <div className="grid grid-cols-2 gap-2">
                {cluster.workEnvironments.map((env, index) => (
                  <div key={index} className="flex items-center">
                    <span className="text-green-600 mr-2">✓</span>
                    <span className="text-gray-700">{env}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose}>
            Explore Another
          </Button>
          <Button onClick={handleFavoriteToggle}>
            <Star className={`w-4 h-4 mr-2 ${isFavorited ? 'fill-current' : ''}`} />
            {isFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
