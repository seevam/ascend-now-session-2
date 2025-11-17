'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, Share, Check, Info, TrendingUp, ThumbsUp } from 'lucide-react';
import { CareerMatcherProvider, useCareerMatcher } from '@/contexts/career-matcher-context';
import confetti from 'canvas-confetti';

export default function ResultsPage() {
  return (
    <CareerMatcherProvider>
      <FitAnalysisResults />
    </CareerMatcherProvider>
  );
}

function FitAnalysisResults() {
  const router = useRouter();
  const { careerMatch, fitScores, selectedCareers } = useCareerMatcher();

  useEffect(() => {
    // Trigger confetti on load
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 }
    });
  }, []);

  if (!careerMatch) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="mb-4">No matching results found.</p>
          <Button onClick={() => router.push('/activities/career-matcher')}>
            Start Matching
          </Button>
        </Card>
      </div>
    );
  }

  const topMatches = [...fitScores]
    .sort((a, b) => b.overallFit - a.overallFit)
    .slice(0, 3);

  const getCareerTitle = (careerId: string) => {
    return selectedCareers.find(c => c.id === careerId)?.title || 'Unknown Career';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">
            🎉 Your Personality-Career Matches
          </h1>
          <p className="text-gray-600">
            Here's how your personality aligns with different careers
          </p>
        </div>

        {/* Top 3 Matches */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Your Best Matches</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topMatches.map((match, index) => (
              <Card key={match.careerId} className="p-6 relative">
                <div className="absolute -top-3 -right-3">
                  <Badge className="text-lg px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600">
                    #{index + 1}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold mb-2">{getCareerTitle(match.careerId)}</h3>

                <div className="flex items-center justify-center my-6">
                  <div className="relative w-32 h-32">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#E5E7EB"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#3B82F6"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${(match.overallFit / 100) * 352} 352`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">
                          {Math.round(match.overallFit)}%
                        </div>
                        <div className="text-xs text-gray-600">Fit</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="my-4" />

                <div>
                  <h4 className="font-bold text-sm mb-2">Why it's a great fit:</h4>
                  <ul className="text-sm space-y-1">
                    {match.strengths.slice(0, 2).map((strength, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* All Careers Comparison */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">All Careers Comparison</h3>
          <div className="space-y-3">
            {[...fitScores]
              .sort((a, b) => b.overallFit - a.overallFit)
              .map((score) => (
                <div key={score.careerId} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{getCareerTitle(score.careerId)}</span>
                      <span className="text-sm font-bold">
                        {Math.round(score.overallFit)}%
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: '100%',
                        background: `linear-gradient(to right, #3B82F6 ${score.overallFit}%, #E5E7EB ${score.overallFit}%)`
                      }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </Card>

        {/* Recommendations */}
        {careerMatch.recommendations.length > 0 && (
          <Card className="p-6">
            <h3 className="font-bold mb-4">Personalized Recommendations</h3>
            <div className="space-y-4">
              {careerMatch.recommendations.map((rec) => (
                <Card key={rec.careerId} className="p-4 bg-blue-50">
                  <h4 className="font-bold mb-2">{rec.careerTitle}</h4>
                  <p className="text-sm text-gray-700 mb-3">{rec.reason}</p>

                  <div className="mb-3">
                    <p className="text-xs font-medium mb-1">DISC Alignment:</p>
                    <p className="text-xs text-gray-600">{rec.discAlignment}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium mb-1">Next Steps:</p>
                    <ul className="text-xs space-y-1">
                      {rec.nextSteps.slice(0, 3).map((step, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span>•</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {/* Insights */}
        {careerMatch.insights.length > 0 && (
          <Card className="p-6">
            <h3 className="font-bold mb-4">Key Insights</h3>
            <div className="space-y-4">
              {careerMatch.insights.slice(0, 4).map((insight, index) => (
                <div key={index} className="flex items-start gap-3">
                  {insight.type === 'strength' && (
                    <ThumbsUp className="w-5 h-5 text-green-600 flex-shrink-0" />
                  )}
                  {insight.type === 'consideration' && (
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  )}
                  {insight.type === 'growth_area' && (
                    <TrendingUp className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                  )}

                  <div>
                    <h4 className="font-bold text-sm">{insight.title}</h4>
                    <p className="text-sm text-gray-700">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Export Options */}
        <div className="flex gap-4 justify-center">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Share with Mentor
          </Button>
        </div>

        {/* Action */}
        <div className="text-center">
          <Button onClick={() => router.push('/activities/career-matcher')}>
            Try Different Careers
          </Button>
        </div>
      </div>
    </div>
  );
}
