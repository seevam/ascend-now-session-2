'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Share2, Home, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CareerClustersProvider, useCareerClusters } from '@/contexts/career-clusters-context';
import { generateShareableURL } from '@/lib/session-data';
import confetti from 'canvas-confetti';

function ResultsSummaryContent() {
  const router = useRouter();
  const { exploration, clusters } = useCareerClusters();
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Trigger confetti celebration
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: randomInRange(0.1, 0.3),
          y: Math.random() - 0.2,
        },
      });
      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: randomInRange(0.7, 0.9),
          y: Math.random() - 0.2,
        },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleShare = () => {
    const url = generateShareableURL(
      exploration,
      '/activities/career-clusters/view'
    );
    setShareUrl(url);
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    // PDF export will be implemented
    alert('PDF export coming soon!');
  };

  if (!exploration.completedAt || exploration.topThreeSelections.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
        <Card className="p-8 max-w-md">
          <h2 className="text-xl font-bold mb-4">No Results Yet</h2>
          <p className="text-gray-600 mb-4">
            Complete the top 3 selection to see your results.
          </p>
          <Button onClick={() => router.push('/activities/career-clusters')}>
            Start Activity
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Congratulations!
          </h1>
          <p className="text-xl text-blue-200">
            You've identified your career pathways
          </p>
        </div>

        {/* Top 3 Selections */}
        <div className="space-y-6 mb-8">
          {exploration.topThreeSelections.map((selection) => {
            const cluster = clusters.find((c) => c.id === selection.cluster);
            if (!cluster) return null;

            return (
              <Card key={selection.cluster} className="p-6 bg-white/95 backdrop-blur">
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{cluster.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="text-lg px-3 py-1">#{selection.rank}</Badge>
                      <h3 className="text-xl font-bold">{cluster.name}</h3>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                      <p className="text-sm font-semibold mb-2 text-blue-900">
                        Your Reasoning:
                      </p>
                      <p className="text-gray-700">{selection.reasoning}</p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold mb-2">Next Steps:</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>→ Research specific careers in this cluster</li>
                        <li>→ Connect with professionals for informational interviews</li>
                        <li>→ Look for internships or volunteer opportunities</li>
                        <li>→ Explore related courses and certifications</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Badges Earned */}
        {exploration.badges.length > 0 && (
          <Card className="p-6 mb-8 bg-white/95 backdrop-blur">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <h3 className="font-bold text-lg">Badges Earned</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {exploration.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <div className="font-semibold text-sm">{badge.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{badge.description}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Activity Stats */}
        <Card className="p-6 mb-8 bg-white/95 backdrop-blur">
          <h3 className="font-bold text-lg mb-4">Your Journey</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {exploration.exploredClusters.length}
              </div>
              <div className="text-sm text-gray-600">Clusters Explored</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {exploration.careersViewed}
              </div>
              <div className="text-sm text-gray-600">Careers Viewed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">
                {exploration.badges.length}
              </div>
              <div className="text-sm text-gray-600">Badges Earned</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">3</div>
              <div className="text-sm text-gray-600">Top Choices</div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            className="bg-white/95 h-14"
            onClick={handleDownloadPDF}
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Button
            variant="outline"
            className="bg-white/95 h-14"
            onClick={handleShare}
          >
            <Share2 className="w-4 h-4 mr-2" />
            {copied ? 'Link Copied!' : 'Share Results'}
          </Button>
          <Button
            className="h-14"
            onClick={() => router.push('/')}
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>

        {shareUrl && (
          <Card className="p-4 mt-4 bg-white/95 backdrop-blur">
            <p className="text-sm font-semibold mb-2">Shareable Link:</p>
            <code className="text-xs bg-gray-100 p-2 rounded block overflow-x-auto">
              {shareUrl}
            </code>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function ResultsSummaryPage() {
  return (
    <CareerClustersProvider>
      <ResultsSummaryContent />
    </CareerClustersProvider>
  );
}
