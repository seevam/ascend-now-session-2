'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  ConceptCard,
  CardPlacement,
  SortingProgress,
  GameScore,
  ConceptType,
} from '@/types/career-concepts';
import conceptsData from '@/data/concept-scenarios.json';
import { calculateGameScore, generateInsights } from '@/lib/scoring-system';

interface CareerConceptsContextType {
  progress: SortingProgress;
  currentCardIndex: number;
  currentCard: ConceptCard | null;
  placeCard: (category: ConceptType) => void;
  nextCard: () => void;
  finalScore: GameScore | null;
  isGameComplete: boolean;
  resetGame: () => void;
}

const CareerConceptsContext = createContext<CareerConceptsContextType | undefined>(
  undefined
);

const STORAGE_KEY = 'ascend_career_concepts_v1';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function CareerConceptsProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<SortingProgress>(() => {
    // Initialize from localStorage or create new
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          return {
            ...parsed.data,
            startedAt: new Date(parsed.data.startedAt),
            completedAt: parsed.data.completedAt
              ? new Date(parsed.data.completedAt)
              : null,
          };
        } catch (e) {
          console.error('Failed to parse stored data:', e);
        }
      }
    }

    // Create new game
    const shuffledCards = shuffleArray(conceptsData.cards as ConceptCard[]);
    return {
      sessionId: `concepts_${Date.now()}`,
      startedAt: new Date(),
      cards: shuffledCards,
      userPlacements: [],
      score: 0,
      accuracy: 0,
      completedAt: null,
      insights: [],
    };
  });

  const [currentCardIndex, setCurrentCardIndex] = useState(
    progress.userPlacements.length
  );
  const [finalScore, setFinalScore] = useState<GameScore | null>(null);

  const currentCard =
    currentCardIndex < progress.cards.length ? progress.cards[currentCardIndex] : null;

  const isGameComplete = currentCardIndex >= progress.cards.length;

  // Save to localStorage whenever progress changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const dataToStore = {
        data: progress,
        version: '1.0',
        expiry: Date.now() + 90 * 24 * 60 * 60 * 1000, // 90 days
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
    }
  }, [progress]);

  // Calculate final score when game is complete
  useEffect(() => {
    if (isGameComplete && progress.userPlacements.length > 0 && !finalScore) {
      const totalTimeMinutes =
        (new Date().getTime() - new Date(progress.startedAt).getTime()) / 1000 / 60;
      const score = calculateGameScore(progress.userPlacements, totalTimeMinutes);
      const insights = generateInsights(progress.userPlacements);

      setFinalScore(score);
      setProgress((prev) => ({
        ...prev,
        score: score.finalScore,
        accuracy: score.accuracy,
        completedAt: new Date(),
        insights,
      }));
    }
  }, [isGameComplete, progress.userPlacements, progress.startedAt, finalScore]);

  const placeCard = (category: ConceptType) => {
    if (!currentCard) return;

    const placement: CardPlacement = {
      cardId: currentCard.id,
      userCategory: category,
      correctCategory: currentCard.correctCategory,
      isCorrect: category === currentCard.correctCategory,
      timeSpent: 0, // Can be enhanced to track actual time
    };

    setProgress((prev) => ({
      ...prev,
      userPlacements: [...prev.userPlacements, placement],
    }));
  };

  const nextCard = () => {
    setCurrentCardIndex((prev) => prev + 1);
  };

  const resetGame = () => {
    const shuffledCards = shuffleArray(conceptsData.cards as ConceptCard[]);
    const newProgress: SortingProgress = {
      sessionId: `concepts_${Date.now()}`,
      startedAt: new Date(),
      cards: shuffledCards,
      userPlacements: [],
      score: 0,
      accuracy: 0,
      completedAt: null,
      insights: [],
    };

    setProgress(newProgress);
    setCurrentCardIndex(0);
    setFinalScore(null);
  };

  return (
    <CareerConceptsContext.Provider
      value={{
        progress,
        currentCardIndex,
        currentCard,
        placeCard,
        nextCard,
        finalScore,
        isGameComplete,
        resetGame,
      }}
    >
      {children}
    </CareerConceptsContext.Provider>
  );
}

export function useCareerConcepts() {
  const context = useContext(CareerConceptsContext);
  if (context === undefined) {
    throw new Error('useCareerConcepts must be used within a CareerConceptsProvider');
  }
  return context;
}
