import Link from "next/link";
import { ArrowRight, Compass, Gamepad2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl font-bold mb-6">
            🎯 Ascend Now Career Discovery
          </h1>
          <p className="text-xl mb-12 text-blue-100">
            Session 2: Explore Career Pathways & Master Career Concepts
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Activity 3: Career Clusters */}
            <Link href="/activities/career-clusters">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all cursor-pointer border border-white/20 h-full">
                <div className="flex justify-center mb-4">
                  <Compass className="w-16 h-16 text-blue-300" />
                </div>
                <h2 className="text-2xl font-bold mb-3">
                  🗺️ Career Cluster Navigator
                </h2>
                <p className="text-blue-100 mb-4">
                  Explore 16 career pathways and discover which ones match your interests
                </p>
                <div className="flex items-center justify-center text-blue-200">
                  <span>Start Exploring</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Activity 4: Career Concepts */}
            <Link href="/activities/career-concepts">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all cursor-pointer border border-white/20 h-full">
                <div className="flex justify-center mb-4">
                  <Gamepad2 className="w-16 h-16 text-green-300" />
                </div>
                <h2 className="text-2xl font-bold mb-3">
                  🎮 Career Concepts Challenge
                </h2>
                <p className="text-blue-100 mb-4">
                  Master the difference between jobs, careers, vocations, passions, and hobbies
                </p>
                <div className="flex items-center justify-center text-blue-200">
                  <span>Start Game</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>

          <div className="text-sm text-blue-200">
            <p>⏱️ Each activity: 20-25 minutes • 📱 Works on any device</p>
          </div>
        </div>
      </div>
    </main>
  );
}
