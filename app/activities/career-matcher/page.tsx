'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Plus, X, Check, AlertTriangle } from 'lucide-react';
import { CareerMatcherProvider, useCareerMatcher } from '@/contexts/career-matcher-context';
import { getTraitIcon } from '@/lib/disc-utils';
import { CareerForMatching, ClusterCategory } from '@/types/career-matching';

export default function CareerMatcherLandingPage() {
  return (
    <CareerMatcherProvider>
      <CareerMatcherLanding />
    </CareerMatcherProvider>
  );
}

function CareerMatcherLanding() {
  const router = useRouter();
  const { personalityProfile, selectedCareers, addCareer, removeCareer } = useCareerMatcher();
  const [showAddCareer, setShowAddCareer] = useState(false);
  const [newCareerTitle, setNewCareerTitle] = useState('');

  const handleAddCareer = () => {
    if (newCareerTitle.trim()) {
      const newCareer: CareerForMatching = {
        id: `career_${Date.now()}`,
        title: newCareerTitle.trim(),
        cluster: 'business_management' as ClusterCategory,
        shortDescription: 'Custom career added by user',
        source: 'user_added'
      };
      addCareer(newCareer);
      setNewCareerTitle('');
      setShowAddCareer(false);
    }
  };

  const handleContinue = () => {
    if (selectedCareers.length >= 3) {
      router.push('/activities/career-matcher/matching');
    }
  };

  // Auto-add some sample careers on mount
  useEffect(() => {
    if (selectedCareers.length === 0) {
      const sampleCareers: CareerForMatching[] = [
        {
          id: 'ux_designer',
          title: 'UX/UI Designer',
          cluster: 'arts_av_communication',
          shortDescription: 'Create user-friendly digital interfaces and experiences',
          source: 'recommended'
        },
        {
          id: 'software_engineer',
          title: 'Software Engineer',
          cluster: 'information_technology',
          shortDescription: 'Design and build software applications and systems',
          source: 'recommended'
        },
        {
          id: 'marketing_manager',
          title: 'Marketing Manager',
          cluster: 'marketing',
          shortDescription: 'Plan and execute marketing campaigns and strategies',
          source: 'recommended'
        }
      ];
      sampleCareers.forEach(addCareer);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-white text-center">
          💼 Match Your Personality to Careers
        </h1>
        <p className="text-lg text-gray-200 mb-8 text-center">
          Let's see how your DISC personality aligns with different career paths
        </p>

        {/* Profile Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="font-bold mb-3">Your Personality Profile</h3>
            {personalityProfile ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-blue-600">
                    {personalityProfile.disc.profileType}
                  </Badge>
                  <span className="text-sm text-gray-600">DISC Profile</span>
                </div>
                <div className="flex gap-3 mt-4">
                  {personalityProfile.disc.dominantTraits.map((trait) => (
                    <div key={trait} className="text-center">
                      <div className="text-3xl mb-1">{getTraitIcon(trait)}</div>
                      <div className="text-xs capitalize font-medium">{trait}</div>
                      <div className="text-xs text-gray-600">
                        {personalityProfile.disc.scores[trait]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <Alert>
                <AlertTriangle className="w-4 h-4" />
                <AlertDescription>
                  Complete the DISC Explorer first to get personalized matches
                </AlertDescription>
                <Button
                  size="sm"
                  className="mt-2"
                  onClick={() => router.push('/activities/disc-explorer')}
                >
                  Take DISC Assessment
                </Button>
              </Alert>
            )}
          </Card>

          <Card className="p-6">
            <h3 className="font-bold mb-3">Selected Careers ({selectedCareers.length})</h3>
            <p className="text-sm text-gray-600 mb-3">
              Select 3-5 careers you'd like to explore
            </p>
            {selectedCareers.length === 0 ? (
              <p className="text-sm text-gray-500">No careers selected yet</p>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedCareers.map((career) => (
                  <div
                    key={career.id}
                    className="flex items-center justify-between text-sm bg-blue-50 p-2 rounded"
                  >
                    <span>{career.title}</span>
                    <button
                      onClick={() => removeCareer(career.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Career Selection */}
        <Card className="p-6 mb-6">
          <h3 className="font-bold mb-4">Add Careers to Explore</h3>

          {!showAddCareer ? (
            <Button variant="outline" onClick={() => setShowAddCareer(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Career
            </Button>
          ) : (
            <div className="flex gap-2">
              <Input
                placeholder="Enter career title..."
                value={newCareerTitle}
                onChange={(e) => setNewCareerTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddCareer()}
              />
              <Button onClick={handleAddCareer}>Add</Button>
              <Button variant="outline" onClick={() => setShowAddCareer(false)}>
                Cancel
              </Button>
            </div>
          )}
        </Card>

        <Button
          size="lg"
          className="w-full"
          disabled={selectedCareers.length < 3 || !personalityProfile}
          onClick={handleContinue}
        >
          Start Matching ({selectedCareers.length} careers)
        </Button>

        {selectedCareers.length < 3 && (
          <p className="text-center text-sm text-yellow-300 mt-2">
            Select at least 3 careers to continue
          </p>
        )}
      </div>
    </div>
  );
}
