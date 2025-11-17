'use client';

import { useRouter } from 'next/navigation';
import { ThumbsUp, Lightbulb, Home, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CareerConceptsProvider, useCareerConcepts } from '@/contexts/career-concepts-context';
import { loadSession2ClusterData } from '@/lib/session-data';
import conceptsData from '@/data/concept-scenarios.json';
import type { ConceptType } from '@/types/career-concepts';

function InsightsContent() {
  const router = useRouter();
  const { progress } = useCareerConcepts();

  const clusterData = loadSession2ClusterData();

  // Calculate category accuracy
  const categoryStats = progress.userPlacements.reduce(
    (acc, placement) => {
      if (!acc[placement.correctCategory]) {
        acc[placement.correctCategory] = { correct: 0, total: 0 };
      }
      acc[placement.correctCategory].total++;
      if (placement.isCorrect) {
        acc[placement.correctCategory].correct++;
      }
      return acc;
    },
    {} as Record<ConceptType, { correct: number; total: number }>
  );

  // Get mistakes
  const mistakes = progress.userPlacements
    .filter((p) => !p.isCorrect)
    .map((p) => {
      const card = progress.cards.find((c) => c.id === p.cardId);
      return {
        cardId: p.cardId,
        cardTitle: card?.title || '',
        userCategory: p.userCategory,
        correctCategory: p.correctCategory,
        explanation: card?.explanation || '',
      };
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-white hover:bg-white/20"
          >
            ← Back
          </Button>
        </div>

        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Personal Insights & Learning
        </h1>

        {/* Strengths */}
        <Card className="p-6 mb-6 bg-white/95 backdrop-blur">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <ThumbsUp className="w-5 h-5 text-green-600" />
            What You Got Right
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(categoryStats).map(([category, stats]) => {
              const accuracy = (stats.correct / stats.total) * 100;
              const categoryInfo = (conceptsData.conceptDefinitions as any)[category];

              return (
                <div
                  key={category}
                  className={`p-4 rounded-lg border-2 ${
                    accuracy === 100
                      ? 'bg-green-50 border-green-300'
                      : accuracy >= 50
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-gray-50 border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{categoryInfo.emoji}</span>
                    <span className="font-bold capitalize">{category}</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    {stats.correct} of {stats.total} correct
                  </div>
                  <div className="text-2xl font-bold">
                    {Math.round(accuracy)}%
                  </div>
                  {accuracy === 100 && (
                    <p className="text-sm text-green-700 mt-2 font-semibold">
                      Perfect understanding! 🎉
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Learning Opportunities */}
        {mistakes.length > 0 && (
          <Card className="p-6 mb-6 bg-white/95 backdrop-blur">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              Learning Opportunities
            </h3>

            <div className="space-y-4">
              {mistakes.map((mistake, index) => (
                <div
                  key={mistake.cardId}
                  className="pb-4 border-b last:border-0"
                >
                  <p className="font-semibold mb-2">{mistake.cardTitle}</p>
                  <div className="flex gap-2 items-center text-sm mb-2">
                    <Badge variant="outline" className="text-red-600 border-red-300">
                      You: {mistake.userCategory}
                    </Badge>
                    <span>→</span>
                    <Badge variant="outline" className="text-green-600 border-green-300">
                      Correct: {mistake.correctCategory}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                    {mistake.explanation}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Concept Review */}
        <Card className="p-6 mb-6 bg-white/95 backdrop-blur">
          <h3 className="font-bold text-lg mb-4">Quick Concept Review</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(conceptsData.conceptDefinitions).map(([key, concept]: [string, any]) => (
              <div key={key} className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{concept.emoji}</span>
                  <h4 className="font-semibold capitalize">{concept.name}</h4>
                </div>
                <p className="text-sm text-gray-600">{concept.definition}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Connection to Career Clusters */}
        {clusterData && (
          <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <h3 className="font-bold text-lg mb-3 text-blue-900">
              Connect to Your Career Clusters
            </h3>
            <p className="text-sm text-blue-800 mb-4">
              Now that you understand these concepts, think about your top 3 career clusters:
            </p>
            <ul className="space-y-3">
              {clusterData.topThreeClusters.slice(0, 3).map((cluster) => (
                <li key={cluster} className="flex items-start text-sm">
                  <span className="text-blue-600 mr-2">•</span>
                  <span className="text-blue-900">
                    Which careers in <strong className="capitalize">{cluster.replace(/_/g, ' ')}</strong>{' '}
                    feel like a <em>vocation</em> (calling) versus just a <em>career</em> (profession)?
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="outline" className="bg-white/95 h-14">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Button variant="outline" className="bg-white/95 h-14">
            <Share2 className="w-4 h-4 mr-2" />
            Share Results
          </Button>
          <Button className="h-14" onClick={() => router.push('/')}>
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function InsightsPage() {
  return (
    <CareerConceptsProvider>
      <InsightsContent />
    </CareerConceptsProvider>
  );
}
