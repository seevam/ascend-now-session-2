'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Trophy, Award, Home, ArrowRight, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CareerConceptsProvider, useCareerConcepts } from '@/contexts/career-concepts-context';
import confetti from 'canvas-confetti';

function ResultsContent() {
  const router = useRouter();
  const { progress, finalScore, resetGame } = useCareerConcepts();

  useEffect(() => {
    if (finalScore) {
      // Celebration confetti
      const duration = 2000;
      const animationEnd = Date.now() + duration;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });
      }, 16);

      return () => clearInterval(interval);
    }
  }, [finalScore]);

  if (!finalScore) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 flex items-center justify-center p-4">
        <Card className="p-8 max-w-md">
          <h2 className="text-xl font-bold mb-4">No Results Yet</h2>
          <p className="text-gray-600 mb-4">
            Complete the sorting game to see your results.
          </p>
          <Button onClick={() => router.push('/activities/career-concepts')}>
            Start Game
          </Button>
        </Card>
      </div>
    );
  }

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Master Navigator':
        return 'from-yellow-400 to-orange-500';
      case 'Career Expert':
        return 'from-purple-400 to-pink-500';
      case 'Path Finder':
        return 'from-blue-400 to-cyan-500';
      case 'Career Learner':
        return 'from-green-400 to-teal-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 py-8 px-4">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold text-white mb-2">Challenge Complete!</h1>
          <p className="text-xl text-teal-200">Here's how you did</p>
        </div>

        {/* Main Score Card */}
        <Card className="p-8 mb-6 bg-white/95 backdrop-blur">
          <div className="text-center mb-6">
            <div className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-2">
              {finalScore.accuracy}%
            </div>
            <p className="text-xl text-gray-600 mb-4">Accuracy</p>

            <Badge
              className={`text-lg py-2 px-6 bg-gradient-to-r ${getRankColor(
                finalScore.rank
              )} text-white`}
            >
              <Trophy className="w-5 h-5 mr-2" />
              {finalScore.rank}
            </Badge>
          </div>

          <Separator className="my-6" />

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-4xl font-bold text-green-600">
                {finalScore.correctPlacements}
              </div>
              <p className="text-sm text-gray-600">Correct</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-4xl font-bold text-red-600">
                {finalScore.totalCards - finalScore.correctPlacements}
              </div>
              <p className="text-sm text-gray-600">Incorrect</p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Score Breakdown */}
          <div>
            <h3 className="font-bold text-center mb-4">Score Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm">Correct Placements</span>
                <span className="font-semibold">
                  {finalScore.correctPlacements} × 10 = {finalScore.correctPlacements * 10} pts
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm">Time Bonus</span>
                <span className="font-semibold">+{finalScore.timeBonus} pts</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span className="text-sm">Perfect Category Bonus</span>
                <span className="font-semibold">+{finalScore.perfectCategoryBonus} pts</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center p-3 bg-blue-100 rounded font-bold">
                <span>Final Score</span>
                <span className="text-blue-700">{finalScore.finalScore} pts</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            className="bg-white/95 h-14"
            onClick={() => router.push('/activities/career-concepts/insights')}
          >
            <Award className="w-4 h-4 mr-2" />
            View Insights
          </Button>
          <Button variant="outline" className="bg-white/95 h-14" onClick={resetGame}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Play Again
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

export default function ResultsPage() {
  return (
    <CareerConceptsProvider>
      <ResultsContent />
    </CareerConceptsProvider>
  );
}
