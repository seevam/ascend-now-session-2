'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function ClusterResultsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
      <div className="container mx-auto max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="text-white hover:bg-white/20 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="p-8 bg-white/95 backdrop-blur">
          <h1 className="text-3xl font-bold mb-4">Select Your Top 3 Clusters</h1>
          <p className="text-gray-600 mb-6">
            This page will allow you to select your top 3 career clusters and provide reasoning
            for each selection. Full implementation coming soon!
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-blue-900 mb-2">🚧 Under Construction</h3>
            <p className="text-blue-800 text-sm">
              The top 3 selection interface is part of the remaining implementation tasks.
              It will include:
            </p>
            <ul className="list-disc list-inside text-blue-800 text-sm mt-2 space-y-1">
              <li>Dropdown menus to select from favorited clusters</li>
              <li>Text areas to explain your reasoning (300 character limit)</li>
              <li>Validation to ensure all fields are complete</li>
              <li>Navigation to results summary upon completion</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
