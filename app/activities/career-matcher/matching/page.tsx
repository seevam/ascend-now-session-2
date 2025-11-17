'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { CareerMatcherProvider, useCareerMatcher } from '@/contexts/career-matcher-context';
import { calculateDISCFit, getAISuggestion } from '@/lib/matching-algorithm';
import { getTraitIcon, getTraitColor } from '@/lib/disc-utils';
import { DISCTrait } from '@/types/disc-personality';

export default function MatchingPage() {
  return (
    <CareerMatcherProvider>
      <MatchingInterface />
    </CareerMatcherProvider>
  );
}

function MatchingInterface() {
  const router = useRouter();
  const {
    selectedCareers,
    currentCareerIndex,
    userRatings,
    personalityProfile,
    setUserRating,
    nextCareer,
    previousCareer,
    calculateMatches
  } = useCareerMatcher();

  if (!personalityProfile || selectedCareers.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="mb-4">No careers or personality profile found.</p>
          <Button onClick={() => router.push('/activities/career-matcher')}>
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const currentCareer = selectedCareers[currentCareerIndex];
  const progress = ((currentCareerIndex + 1) / selectedCareers.length) * 100;
  const discFitScore = calculateDISCFit(currentCareer, personalityProfile.disc);
  const aiSuggestion = getAISuggestion(currentCareer, personalityProfile.disc);

  const handleRating = (rating: number) => {
    setUserRating(currentCareer.id, rating);
  };

  const handleNext = () => {
    if (currentCareerIndex === selectedCareers.length - 1) {
      calculateMatches();
      router.push('/activities/career-matcher/results');
    } else {
      nextCareer();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-white text-sm">
            Career {currentCareerIndex + 1} of {selectedCareers.length}
          </div>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Career Details */}
          <div className="md:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-2">{currentCareer.title}</h2>
              <Badge className="mb-4">
                {currentCareer.cluster.replace(/_/g, ' ')}
              </Badge>
              <p className="text-gray-700 mb-4">{currentCareer.shortDescription}</p>

              <Separator className="my-4" />

              {/* DISC Alignment */}
              <div>
                <h3 className="font-bold mb-3">DISC Personality Alignment</h3>
                <div className="space-y-3">
                  {(['dominance', 'influence', 'steadiness', 'conscientiousness'] as DISCTrait[]).map(
                    (trait) => {
                      const traitFit = discFitScore.traitFits[trait];
                      return (
                        <div key={trait} className="flex items-center gap-3">
                          <span className="text-2xl">{getTraitIcon(trait)}</span>
                          <div className="flex-1">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="capitalize">{trait}</span>
                              <span className="font-medium">{Math.round(traitFit)}% fit</span>
                            </div>
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: '100%',
                                background: `linear-gradient(to right, ${getTraitColor(
                                  trait
                                )} ${traitFit}%, #E5E7EB ${traitFit}%)`
                              }}
                            />
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Rating & AI Suggestion */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-bold mb-3">Your Fit Rating</h3>
              <p className="text-sm text-gray-600 mb-4">
                How well do you think your personality fits this career?
              </p>
              <div className="flex justify-center mb-4 gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => handleRating(rating)}
                    className={`w-12 h-12 rounded-full border-2 font-bold transition ${
                      (userRatings[currentCareer.id] || 0) >= rating
                        ? 'bg-yellow-400 border-yellow-500 text-white'
                        : 'bg-white border-gray-300 text-gray-400 hover:border-yellow-400'
                    }`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
              <div className="text-center">
                <Badge className="text-lg">
                  {userRatings[currentCareer.id] || '—'} / 5
                </Badge>
              </div>
            </Card>

            <Card className="p-6 bg-blue-50">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                AI Suggestion
              </h3>
              <p className="text-sm mb-3">
                Based on your DISC profile ({personalityProfile.disc.profileType}):
              </p>
              <p className="text-sm text-gray-700 mb-3">{aiSuggestion}</p>
              <Badge className="bg-blue-600">
                {Math.round(discFitScore.overallFit)}% Match
              </Badge>
            </Card>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                disabled={currentCareerIndex === 0}
                onClick={previousCareer}
              >
                ← Previous
              </Button>
              <Button className="flex-1" onClick={handleNext}>
                {currentCareerIndex === selectedCareers.length - 1 ? 'View Results' : 'Next →'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
