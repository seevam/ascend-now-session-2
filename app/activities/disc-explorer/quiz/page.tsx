'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft } from 'lucide-react';
import { DISCExplorerProvider, useDISCExplorer } from '@/contexts/disc-explorer-context';

export default function DISCQuizPage() {
  return (
    <DISCExplorerProvider>
      <DISCQuiz />
    </DISCExplorerProvider>
  );
}

function DISCQuiz() {
  const router = useRouter();
  const {
    quizQuestions,
    quizAnswers,
    currentQuizIndex,
    setQuizAnswer,
    nextQuestion,
    previousQuestion,
    completeQuiz,
    isQuizComplete
  } = useDISCExplorer();

  const currentQuestion = quizQuestions[currentQuizIndex];
  const progress = ((currentQuizIndex + 1) / quizQuestions.length) * 100;

  const handleAnswer = (optionIndex: number) => {
    setQuizAnswer(currentQuizIndex, optionIndex);
  };

  const handleNext = () => {
    if (currentQuizIndex === quizQuestions.length - 1 && isQuizComplete) {
      completeQuiz();
      router.push('/activities/disc-explorer/profile');
    } else {
      nextQuestion();
    }
  };

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
      <div className="max-w-3xl mx-auto">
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
            Question {currentQuizIndex + 1} of {quizQuestions.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="p-8 mb-6">
          <h3 className="text-xl font-bold mb-4">{currentQuestion.scenario}</h3>
          <p className="text-gray-600 mb-6">Choose the option that best describes you:</p>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                className={`w-full p-4 text-left border-2 rounded-lg transition ${
                  quizAnswers[currentQuizIndex] === index
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => handleAnswer(index)}
              >
                <div className="font-medium mb-1">{option.label}</div>
                <div className="text-sm text-gray-600">{option.description}</div>
              </button>
            ))}
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            disabled={currentQuizIndex === 0}
            onClick={previousQuestion}
          >
            ← Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={quizAnswers[currentQuizIndex] === undefined}
          >
            {currentQuizIndex === quizQuestions.length - 1 ? 'View Results' : 'Next →'}
          </Button>
        </div>
      </div>
    </div>
  );
}
