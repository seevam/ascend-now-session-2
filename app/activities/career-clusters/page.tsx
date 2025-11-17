'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CareerClustersProvider } from '@/contexts/career-clusters-context';
import ClusterExplorer from '@/components/career-clusters/cluster-explorer';
import { loadSession1Data } from '@/lib/session-data';

function LandingPage({ onStart }: { onStart: () => void }) {
  const [hasSession1Data, setHasSession1Data] = useState(false);

  useEffect(() => {
    const session1Data = loadSession1Data();
    setHasSession1Data(!!session1Data);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <Card className="max-w-3xl w-full p-8 bg-white/95 backdrop-blur">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🗺️</div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Navigate Your Career Clusters
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Explore 16 career pathways and discover which ones match your interests
          </p>
        </div>

        {hasSession1Data && (
          <Alert className="mb-6 bg-blue-50 border-blue-200">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <AlertTitle className="text-blue-900">We found your Interest Profile!</AlertTitle>
            <AlertDescription className="text-blue-800">
              We'll suggest clusters that match your interests from Session 1.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-4">
          <Button
            size="lg"
            className="w-full text-lg h-14"
            onClick={onStart}
          >
            {hasSession1Data ? 'Start with My Interests' : 'Start Exploring'}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>⏱️ Time: 20-25 minutes • 📱 Works on any device</p>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="font-semibold mb-3 text-gray-900">What you'll do:</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Explore all 16 career clusters with detailed information</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Discover careers that match your interests</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Select your top 3 clusters and explain why</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Earn badges for exploring and learning</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
}

export default function CareerClustersActivity() {
  const [started, setStarted] = useState(false);

  if (!started) {
    return <LandingPage onStart={() => setStarted(true)} />;
  }

  return (
    <CareerClustersProvider>
      <ClusterExplorer />
    </CareerClustersProvider>
  );
}
