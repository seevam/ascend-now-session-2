'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Slider } from '@/components/ui/slider';
import { Info, ArrowLeft } from 'lucide-react';
import { DISCTrait, DISCScore } from '@/types/disc-personality';
import { getTraitIcon, getTraitShortDescription, getTraitName } from '@/lib/disc-utils';
import { DISCExplorerProvider, useDISCExplorer } from '@/contexts/disc-explorer-context';

export default function DISCInputPage() {
  return (
    <DISCExplorerProvider>
      <DISCInput />
    </DISCExplorerProvider>
  );
}

function DISCInput() {
  const router = useRouter();
  const { setScoresManually } = useDISCExplorer();

  const [scores, setScores] = useState<DISCScore>({
    dominance: 50,
    influence: 50,
    steadiness: 50,
    conscientiousness: 50
  });

  const handleScoreChange = (trait: DISCTrait, value: number) => {
    setScores(prev => ({ ...prev, [trait]: value }));
  };

  const handleContinue = () => {
    setScoresManually(scores);
    router.push('/activities/disc-explorer/profile');
  };

  const traits: DISCTrait[] = ['dominance', 'influence', 'steadiness', 'conscientiousness'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-white">Enter Your DISC Scores</h1>
        </div>

        <Card className="p-6">
          <Alert className="mb-6">
            <Info className="w-4 h-4" />
            <AlertTitle>Need your DISC results?</AlertTitle>
            <AlertDescription>
              If you took the DISC assessment at{' '}
              <a
                href="https://discpersonalitytesting.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                discpersonalitytesting.com
              </a>
              , enter your scores below.
            </AlertDescription>
          </Alert>

          <div className="space-y-6">
            {traits.map((trait) => (
              <Card key={trait} className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{getTraitIcon(trait)}</span>
                  <div>
                    <h3 className="font-bold">{getTraitName(trait)}</h3>
                    <p className="text-sm text-gray-600">{getTraitShortDescription(trait)}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Score: {scores[trait]}</span>
                    <span className="text-gray-500">0-100</span>
                  </div>
                  <Slider
                    value={[scores[trait]]}
                    onValueChange={([value]) => handleScoreChange(trait, value)}
                    min={0}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Low</span>
                    <span>Moderate</span>
                    <span>High</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Button
            size="lg"
            className="w-full mt-6"
            onClick={handleContinue}
          >
            Continue to Profile
          </Button>
        </Card>
      </div>
    </div>
  );
}
