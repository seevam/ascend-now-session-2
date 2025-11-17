'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, Share, Check, ThumbsUp, AlertTriangle, Info } from 'lucide-react';
import { DISCExplorerProvider, useDISCExplorer } from '@/contexts/disc-explorer-context';
import { getTraitIcon, getTraitColor } from '@/lib/disc-utils';
import { DISCTrait } from '@/types/disc-personality';
import confetti from 'canvas-confetti';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer
} from 'recharts';

export default function DISCProfilePage() {
  return (
    <DISCExplorerProvider>
      <DISCProfile />
    </DISCExplorerProvider>
  );
}

function DISCProfile() {
  const router = useRouter();
  const { profile } = useDISCExplorer();

  useEffect(() => {
    // Trigger confetti on load
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="mb-4">No DISC profile found.</p>
          <Button onClick={() => router.push('/activities/disc-explorer')}>
            Take Assessment
          </Button>
        </Card>
      </div>
    );
  }

  const radarData = [
    { trait: 'D', value: profile.scores.dominance },
    { trait: 'I', value: profile.scores.influence },
    { trait: 'S', value: profile.scores.steadiness },
    { trait: 'C', value: profile.scores.conscientiousness }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Your DISC Profile: {profile.profileType}</h1>
          <p className="text-gray-600">
            Understanding your personality traits for career success
          </p>
        </div>

        {/* Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <Card className="p-6">
            <h3 className="font-bold mb-4 text-center">Your DISC Scores</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="trait" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Your Profile"
                  dataKey="value"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          {/* Dominant Traits */}
          <Card className="p-6">
            <h3 className="font-bold mb-4">Your Dominant Traits</h3>
            <div className="space-y-4">
              {profile.dominantTraits.map((trait) => (
                <div key={trait} className="flex items-center gap-3">
                  <span className="text-4xl">{getTraitIcon(trait)}</span>
                  <div className="flex-1">
                    <h4 className="font-bold capitalize">{trait}</h4>
                    <p className="text-sm text-gray-600">
                      Score: {profile.scores[trait]}
                    </p>
                    <div
                      className="h-2 rounded-full mt-2"
                      style={{
                        width: '100%',
                        background: `linear-gradient(to right, ${getTraitColor(
                          trait
                        )} ${profile.scores[trait]}%, #E5E7EB ${profile.scores[trait]}%)`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div>
              <h4 className="font-medium mb-2">What this means:</h4>
              <p className="text-sm text-gray-700">
                {profile.traitDescriptions[profile.dominantTraits[0]]?.description}
              </p>
            </div>
          </Card>
        </div>

        {/* Trait Deep Dive */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">Your Personality Traits Explained</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(['dominance', 'influence', 'steadiness', 'conscientiousness'] as DISCTrait[]).map(
              (trait) => {
                const analysis = profile.traitDescriptions[trait];
                return (
                  <div key={trait} className="border rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-3xl">{getTraitIcon(trait)}</span>
                      <div>
                        <h4 className="font-bold capitalize">{trait}</h4>
                        <Badge>{analysis.level} - {analysis.score}</Badge>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-3">{analysis.description}</p>

                    <div className="space-y-2">
                      <div>
                        <div className="flex items-center gap-1 text-xs font-medium text-green-700 mb-1">
                          <ThumbsUp className="w-3 h-3" />
                          Strengths
                        </div>
                        <ul className="text-xs space-y-1">
                          {analysis.strengths.slice(0, 2).map((strength, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </Card>

        {/* Work Styles */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">Your Ideal Work Styles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.workStyles.map((style) => (
              <Card key={style.name} className="p-4 bg-blue-50">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold">{style.name}</h4>
                  <Badge>{style.fitScore}% Fit</Badge>
                </div>
                <p className="text-sm text-gray-700 mb-2">{style.description}</p>
                <div className="flex flex-wrap gap-1">
                  {style.characteristics.map((char) => (
                    <Badge key={char} variant="secondary" className="text-xs">
                      {char}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Ideal Environments */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">Best Work Environments for You</h3>
          <div className="space-y-4">
            {profile.idealEnvironments.map((env) => (
              <Card key={env.type} className="p-4 bg-green-50">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold">{env.type}</h4>
                  <Badge className="bg-green-600">{env.fitScore}% Fit</Badge>
                </div>
                <p className="text-sm text-gray-700 mb-3">{env.description}</p>
                <div>
                  <p className="text-xs font-medium mb-1">Sample Roles:</p>
                  <div className="flex flex-wrap gap-1">
                    {env.sampleRoles.map((role) => (
                      <Badge key={role} variant="secondary" className="text-xs">
                        {role}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Next Steps */}
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="font-bold mb-3">What's Next?</h3>
          <p className="text-sm text-gray-700 mb-4">
            Now that you understand your work personality, it's time to match it with specific
            careers!
          </p>
          <Button onClick={() => router.push('/activities/career-matcher')}>
            Match Your Personality to Careers →
          </Button>
        </Card>

        {/* Export Options */}
        <div className="flex gap-4 justify-center">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Profile
          </Button>
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Share with Mentor
          </Button>
        </div>
      </div>
    </div>
  );
}
