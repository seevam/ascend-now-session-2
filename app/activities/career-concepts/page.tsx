'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Book, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { CareerConceptsProvider } from '@/contexts/career-concepts-context';
import SortingArena from '@/components/career-concepts/sorting-arena';
import conceptsData from '@/data/concept-scenarios.json';

function TutorialModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const concepts = [
    {
      type: 'job',
      ...conceptsData.conceptDefinitions.job,
    },
    {
      type: 'career',
      ...conceptsData.conceptDefinitions.career,
    },
    {
      type: 'vocation',
      ...conceptsData.conceptDefinitions.vocation,
    },
    {
      type: 'passion',
      ...conceptsData.conceptDefinitions.passion,
    },
    {
      type: 'hobby',
      ...conceptsData.conceptDefinitions.hobby,
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Understanding Career Concepts</DialogTitle>
          <DialogDescription>
            Learn the difference between these 5 important concepts
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {concepts.map((concept) => (
            <Card key={concept.type} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-4">
                <span className="text-4xl">{concept.emoji}</span>
                <div className="flex-1">
                  <h4 className="font-bold text-lg capitalize mb-2">{concept.name}</h4>
                  <p className="text-gray-700 mb-3">{concept.definition}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-semibold">Examples:</span>
                      <ul className="mt-1 space-y-1">
                        {concept.examples.map((example, i) => (
                          <li key={i} className="text-gray-600">
                            • {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold">Key Traits:</span>
                      <ul className="mt-1 space-y-1">
                        {concept.keyTraits.map((trait, i) => (
                          <li key={i} className="text-gray-600">
                            • {trait}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <DialogFooter>
          <Button onClick={onClose} size="lg" className="w-full">
            <Play className="w-4 h-4 mr-2" />
            Got it! Let's Play
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LandingPage({
  onStart,
  onShowTutorial,
}: {
  onStart: () => void;
  onShowTutorial: () => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 flex items-center justify-center p-4">
      <Card className="max-w-3xl w-full p-8 bg-white/95 backdrop-blur">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🎮</div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Career Concepts Challenge
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Can you tell the difference between jobs, careers, vocations, passions, and hobbies?
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-blue-900 mb-3">How to Play:</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800">
            <li>Read each scenario card</li>
            <li>Drag it to the correct category</li>
            <li>Get instant feedback with explanations</li>
            <li>Complete all 25 cards to see your score!</li>
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Button size="lg" variant="outline" onClick={onShowTutorial} className="h-16">
            <Book className="w-5 h-5 mr-2" />
            Learn the Concepts First
          </Button>
          <Button size="lg" onClick={onStart} className="h-16">
            <Play className="w-5 h-5 mr-2" />
            Start Game
          </Button>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>⏱️ Time: 15-20 minutes • 🎯 25 scenarios • 🏆 5 ranks to achieve</p>
        </div>
      </Card>
    </div>
  );
}

export default function CareerConceptsActivity() {
  const router = useRouter();
  const [gameState, setGameState] = useState<'landing' | 'playing'>('landing');
  const [showTutorial, setShowTutorial] = useState(false);

  const handleStart = () => {
    setGameState('playing');
  };

  if (gameState === 'landing') {
    return (
      <>
        <LandingPage
          onStart={handleStart}
          onShowTutorial={() => setShowTutorial(true)}
        />
        <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
      </>
    );
  }

  return (
    <CareerConceptsProvider>
      <SortingArena />
    </CareerConceptsProvider>
  );
}
