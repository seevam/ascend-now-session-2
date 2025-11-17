'use client';

import { useRouter } from 'next/navigation';
import { Gamepad2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function CareerConceptsActivity() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 flex items-center justify-center p-4">
      <Card className="max-w-3xl w-full p-8 bg-white/95 backdrop-blur">
        <div className="mb-4">
          <Button
            variant="ghost"
            onClick={() => router.push('/')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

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
            <li>Get instant feedback</li>
            <li>Complete all cards to see your score!</li>
          </ol>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-yellow-900 mb-2">🚧 Under Construction</h3>
          <p className="text-yellow-800 text-sm">
            Activity 4: Career Concepts Sorting Game is part of the remaining implementation.
            It will include:
          </p>
          <ul className="list-disc list-inside text-yellow-800 text-sm mt-2 space-y-1">
            <li>Tutorial modal with concept definitions</li>
            <li>25 scenario cards to sort via drag-and-drop</li>
            <li>Immediate feedback with explanations and fun facts</li>
            <li>Scoring system with ranks (Concept Explorer to Master Navigator)</li>
            <li>Personal insights based on performance</li>
            <li>PDF export and shareable results</li>
          </ul>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>⏱️ Time: 15-20 minutes • 🎯 25 scenarios • 🏆 Multiple ranks to achieve</p>
        </div>
      </Card>
    </div>
  );
}
