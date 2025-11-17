'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CareerClustersProvider, useCareerClusters } from '@/contexts/career-clusters-context';
import type { ClusterCategory, TopClusterSelection } from '@/types/career-clusters';

function TopThreeSelectionContent() {
  const router = useRouter();
  const { exploration, clusters, setTopThreeSelections, completeActivity } = useCareerClusters();

  const [selections, setSelections] = useState<
    Array<{ cluster: ClusterCategory | ''; reasoning: string }>
  >([
    { cluster: '', reasoning: '' },
    { cluster: '', reasoning: '' },
    { cluster: '', reasoning: '' },
  ]);

  const favorited = clusters.filter((c) =>
    exploration.favoritedClusters.includes(c.id)
  );

  const handleClusterSelect = (index: number, clusterId: string) => {
    const newSelections = [...selections];
    newSelections[index].cluster = clusterId as ClusterCategory;
    setSelections(newSelections);
  };

  const handleReasoningChange = (index: number, reasoning: string) => {
    const newSelections = [...selections];
    newSelections[index].reasoning = reasoning;
    setSelections(newSelections);
  };

  const getAvailableClusters = (currentIndex: number) => {
    const selectedIds = selections
      .map((s, i) => (i !== currentIndex ? s.cluster : ''))
      .filter(Boolean);
    return favorited.filter((c) => !selectedIds.includes(c.id));
  };

  const isComplete =
    selections.every((s) => s.cluster && s.reasoning.trim().length >= 20) &&
    new Set(selections.map((s) => s.cluster)).size === 3;

  const handleComplete = () => {
    const topThree: TopClusterSelection[] = selections.map((s, index) => ({
      rank: (index + 1) as 1 | 2 | 3,
      cluster: s.cluster as ClusterCategory,
      reasoning: s.reasoning,
      interestedCareers: [],
    }));

    setTopThreeSelections(topThree);
    completeActivity();
    router.push('/activities/career-clusters/summary');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-5xl mx-auto p-8 bg-white/95 backdrop-blur">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Select Your Top 3 Career Clusters</h1>
            <p className="text-gray-600">
              You've explored multiple clusters! Now choose your top 3 and explain why they
              interest you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[0, 1, 2].map((index) => {
              const available = getAvailableClusters(index);
              const selected = selections[index];
              const selectedCluster = clusters.find((c) => c.id === selected.cluster);

              return (
                <Card key={index} className="p-6 border-2">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-bold text-lg">Choice #{index + 1}</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="mb-2 block">Select Cluster</Label>
                      <Select
                        value={selected.cluster}
                        onValueChange={(value) => handleClusterSelect(index, value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a cluster..." />
                        </SelectTrigger>
                        <SelectContent>
                          {available.map((cluster) => (
                            <SelectItem key={cluster.id} value={cluster.id}>
                              <div className="flex items-center gap-2">
                                <span>{cluster.icon}</span>
                                <span className="text-sm">{cluster.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedCluster && (
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xl">{selectedCluster.icon}</span>
                          <span className="font-medium text-sm">{selectedCluster.name}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          {selectedCluster.shortDescription}
                        </p>
                      </div>
                    )}

                    {selected.cluster && (
                      <div>
                        <Label className="mb-2 block">
                          Why does this cluster interest you?
                          <span className="text-red-500 ml-1">*</span>
                        </Label>
                        <Textarea
                          placeholder="Explain your interest in this cluster..."
                          value={selected.reasoning}
                          onChange={(e) => handleReasoningChange(index, e.target.value)}
                          rows={5}
                          maxLength={300}
                          className="resize-none"
                        />
                        <div className="flex justify-between mt-1">
                          <span
                            className={`text-xs ${
                              selected.reasoning.length < 20
                                ? 'text-red-500'
                                : 'text-gray-500'
                            }`}
                          >
                            {selected.reasoning.length < 20
                              ? `At least ${20 - selected.reasoning.length} more characters`
                              : 'Minimum met'}
                          </span>
                          <span className="text-xs text-gray-500">
                            {selected.reasoning.length}/300
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {selected.cluster && selected.reasoning.trim().length >= 20 && (
                    <div className="mt-4 flex items-center gap-2 text-green-600 text-sm">
                      <Check className="w-4 h-4" />
                      <span>Complete</span>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              disabled={!isComplete}
              onClick={handleComplete}
              className="px-8"
            >
              Complete Activity →
            </Button>
            {!isComplete && (
              <p className="text-sm text-gray-500 mt-2">
                Fill in all three selections with at least 20 characters each
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function TopThreeSelectionPage() {
  return (
    <CareerClustersProvider>
      <TopThreeSelectionContent />
    </CareerClustersProvider>
  );
}
