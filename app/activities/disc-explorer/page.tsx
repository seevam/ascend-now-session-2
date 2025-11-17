'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, Info } from 'lucide-react';
import { DISCExplorerProvider } from '@/contexts/disc-explorer-context';

export default function DISCExplorerLandingPage() {
  return (
    <DISCExplorerProvider>
      <DISCExplorerLanding />
    </DISCExplorerProvider>
  );
}

function DISCExplorerLanding() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8">
          <h1 className="text-4xl font-bold mb-4 text-center">
            🎭 Discover Your Work Personality
          </h1>
          <p className="text-lg text-gray-600 mb-6 text-center">
            Understand your DISC personality traits and how they shape your ideal work environment
          </p>

          {/* What is DISC */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <div className="flex items-start gap-2 mb-2">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <h3 className="font-bold text-blue-900">What is DISC?</h3>
            </div>
            <p className="text-sm text-gray-700 mb-3">
              DISC measures four personality traits that influence how you work:
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💪</span>
                <span className="text-sm">
                  <strong>D</strong>ominance - Results-focused
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🤝</span>
                <span className="text-sm">
                  <strong>I</strong>nfluence - People-oriented
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                <span className="text-sm">
                  <strong>S</strong>teadiness - Stability-seeking
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <span className="text-sm">
                  <strong>C</strong>onscientiousness - Quality-focused
                </span>
              </div>
            </div>
          </div>

          {/* Input Method Selection */}
          <div className="space-y-3">
            <Card
              className="p-4 cursor-pointer hover:shadow-lg transition hover:border-blue-500"
              onClick={() => router.push('/activities/disc-explorer/input')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold">I already have my DISC scores</h4>
                  <p className="text-sm text-gray-600">Enter your scores directly</p>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
            </Card>

            <Card
              className="p-4 cursor-pointer hover:shadow-lg transition hover:border-blue-500"
              onClick={() => router.push('/activities/disc-explorer/quiz')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold">Take a quick DISC quiz</h4>
                  <p className="text-sm text-gray-600">12 questions • 5-7 minutes</p>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
            </Card>
          </div>

          <p className="text-sm text-gray-500 mt-6 text-center">
            ⏱️ Total time: 20-25 minutes
          </p>
        </Card>
      </div>
    </div>
  );
}
