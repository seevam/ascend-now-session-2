'use client';

import { useEffect } from 'react';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import confetti from 'canvas-confetti';
import type { ConceptType } from '@/types/career-concepts';
import conceptsData from '@/data/concept-scenarios.json';

interface Props {
  isCorrect: boolean;
  correctCategory: ConceptType;
  explanation: string;
  funFact?: string;
  onContinue: () => void;
}

export default function FeedbackModal({
  isCorrect,
  correctCategory,
  explanation,
  funFact,
  onContinue,
}: Props) {
  useEffect(() => {
    if (isCorrect) {
      // Trigger small confetti for correct answer
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  }, [isCorrect]);

  const categoryInfo = (conceptsData.conceptDefinitions as any)[correctCategory];

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            {isCorrect ? (
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            ) : (
              <XCircle className="w-8 h-8 text-red-600" />
            )}
            <DialogTitle className={isCorrect ? 'text-green-700' : 'text-red-700'}>
              {isCorrect ? '✓ Correct!' : '✗ Not Quite'}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {!isCorrect && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-900">
                This is actually a{' '}
                <span className="font-bold capitalize">{correctCategory}</span>
              </p>
              <p className="text-sm text-blue-800 mt-1">{categoryInfo.definition}</p>
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-600" />
              Why?
            </h4>
            <p className="text-gray-700 text-sm">{explanation}</p>
          </div>

          {funFact && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
              <p className="text-sm">
                <span className="font-bold">💡 Fun Fact:</span> {funFact}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button onClick={onContinue} size="lg" className="w-full">
            Continue →
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
