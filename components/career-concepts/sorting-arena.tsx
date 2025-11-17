'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Book } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useCareerConcepts } from '@/contexts/career-concepts-context';
import FeedbackModal from './feedback-modal';
import type { ConceptType } from '@/types/career-concepts';
import conceptsData from '@/data/concept-scenarios.json';

const CATEGORIES: Array<{ type: ConceptType; emoji: string; name: string; color: string }> = [
  { type: 'job', emoji: '💼', name: 'Job', color: 'bg-blue-100 border-blue-300' },
  { type: 'career', emoji: '📈', name: 'Career', color: 'bg-green-100 border-green-300' },
  { type: 'vocation', emoji: '✨', name: 'Vocation', color: 'bg-purple-100 border-purple-300' },
  { type: 'passion', emoji: '❤️', name: 'Passion', color: 'bg-red-100 border-red-300' },
  { type: 'hobby', emoji: '🎨', name: 'Hobby', color: 'bg-yellow-100 border-yellow-300' },
];

export default function SortingArena() {
  const router = useRouter();
  const {
    progress,
    currentCardIndex,
    currentCard,
    placeCard,
    nextCard,
    isGameComplete,
  } = useCareerConcepts();

  const [selectedCategory, setSelectedCategory] = useState<ConceptType | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastPlacement, setLastPlacement] = useState<{
    isCorrect: boolean;
    correctCategory: ConceptType;
  } | null>(null);

  const handleCategorySelect = (category: ConceptType) => {
    if (!currentCard) return;

    setSelectedCategory(category);
    placeCard(category);

    // Show feedback
    setLastPlacement({
      isCorrect: category === currentCard.correctCategory,
      correctCategory: currentCard.correctCategory,
    });
    setShowFeedback(true);
  };

  const handleContinue = () => {
    setShowFeedback(false);
    setSelectedCategory(null);
    setLastPlacement(null);
    nextCard();
  };

  // Redirect to results when game is complete
  if (isGameComplete) {
    router.push('/activities/career-concepts/results');
    return null;
  }

  if (!currentCard) return null;

  const progressPercentage = ((currentCardIndex + 1) / progress.cards.length) * 100;
  const correctCount = progress.userPlacements.filter((p) => p.isCorrect).length;
  const incorrectCount = progress.userPlacements.length - correctCount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900">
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
                Exit
              </Button>
              <div>
                <h1 className="text-xl font-bold text-white">Career Concepts Challenge</h1>
                <p className="text-sm text-blue-200">
                  Card {currentCardIndex + 1} of {progress.cards.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Card Area */}
          <div className="flex-1">
            <Card className="p-8 mb-6 bg-white/95 backdrop-blur">
              <div className="text-center mb-4">
                <Badge
                  variant={
                    currentCard.difficulty === 'easy'
                      ? 'secondary'
                      : currentCard.difficulty === 'medium'
                      ? 'default'
                      : 'destructive'
                  }
                  className="text-sm"
                >
                  {currentCard.difficulty.toUpperCase()}
                </Badge>
              </div>

              <h3 className="text-2xl font-bold text-center mb-4">
                {currentCard.title}
              </h3>
              <p className="text-gray-600 text-center mb-6">{currentCard.description}</p>

              <div className="text-center text-sm text-gray-500">
                Click a category below to place this card
              </div>
            </Card>

            {/* Category Zones */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category.type}
                  onClick={() => handleCategorySelect(category.type)}
                  disabled={showFeedback}
                  className={`p-6 rounded-lg border-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                    category.color
                  } ${
                    selectedCategory === category.type
                      ? 'ring-4 ring-blue-500 scale-105'
                      : ''
                  }`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">{category.emoji}</div>
                    <div className="font-bold text-sm">{category.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Progress Sidebar */}
          <div className="lg:w-80 space-y-4">
            <Card className="p-6 bg-white/95 backdrop-blur">
              <h3 className="font-bold text-lg mb-4">Your Progress</h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Cards Sorted</span>
                    <span className="font-semibold">
                      {currentCardIndex}/{progress.cards.length}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                    <div className="text-xs text-gray-600">Correct</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{incorrectCount}</div>
                    <div className="text-xs text-gray-600">Incorrect</div>
                  </div>
                </div>

                {progress.userPlacements.length > 0 && (
                  <div className="pt-4 border-t">
                    <div className="text-sm font-semibold mb-2">Current Accuracy:</div>
                    <div className="text-3xl font-bold text-blue-600">
                      {Math.round((correctCount / progress.userPlacements.length) * 100)}%
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-white/95 backdrop-blur">
              <h3 className="font-bold mb-3">Quick Reference</h3>
              <div className="space-y-2 text-xs">
                {CATEGORIES.map((cat) => (
                  <div key={cat.type} className="flex items-center gap-2">
                    <span className="text-lg">{cat.emoji}</span>
                    <div>
                      <div className="font-semibold">{cat.name}</div>
                      <div className="text-gray-600 line-clamp-1">
                        {(conceptsData.conceptDefinitions as any)[cat.type].definition}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {showFeedback && lastPlacement && currentCard && (
        <FeedbackModal
          isCorrect={lastPlacement.isCorrect}
          correctCategory={lastPlacement.correctCategory}
          explanation={currentCard.explanation}
          funFact={currentCard.funFact}
          onContinue={handleContinue}
        />
      )}
    </div>
  );
}
