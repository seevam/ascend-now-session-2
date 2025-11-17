'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  DISCScore,
  DISCProfile,
  ScenarioResult,
  DISCQuizQuestion
} from '@/types/disc-personality';
import {
  generateSessionId,
  getDominantTraits,
  determineProfileType,
  analyzeTrait,
  generateWorkStyles,
  generateIdealEnvironments,
  saveDISCProfile,
  loadDISCProfile,
  calculateQuizScores
} from '@/lib/disc-utils';
import discQuizData from '@/data/disc-quiz.json';

interface DISCExplorerContextType {
  // State
  scores: DISCScore | null;
  quizAnswers: (number | undefined)[];
  currentQuizIndex: number;
  profile: DISCProfile | null;
  scenarioResults: ScenarioResult[];

  // Actions
  setScoresManually: (scores: DISCScore) => void;
  setQuizAnswer: (questionIndex: number, answerIndex: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  completeQuiz: () => void;
  addScenarioResult: (result: ScenarioResult) => void;
  finalizeProfile: () => void;
  loadExistingProfile: () => void;
  clearProfile: () => void;

  // Computed
  quizQuestions: DISCQuizQuestion[];
  isQuizComplete: boolean;
}

const DISCExplorerContext = createContext<DISCExplorerContextType | undefined>(undefined);

export function DISCExplorerProvider({ children }: { children: ReactNode }) {
  const [scores, setScores] = useState<DISCScore | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<(number | undefined)[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [profile, setProfile] = useState<DISCProfile | null>(null);
  const [scenarioResults, setScenarioResults] = useState<ScenarioResult[]>([]);

  const quizQuestions = discQuizData.questions as DISCQuizQuestion[];

  // Initialize quiz answers array
  useEffect(() => {
    if (quizAnswers.length === 0) {
      setQuizAnswers(new Array(quizQuestions.length).fill(undefined));
    }
  }, [quizQuestions.length]);

  // Load existing profile on mount
  useEffect(() => {
    loadExistingProfile();
  }, []);

  const setScoresManually = (newScores: DISCScore) => {
    setScores(newScores);
    createProfile(newScores, 'manual');
  };

  const setQuizAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...quizAnswers];
    newAnswers[questionIndex] = answerIndex;
    setQuizAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuizIndex > 0) {
      setCurrentQuizIndex(currentQuizIndex - 1);
    }
  };

  const completeQuiz = () => {
    // Calculate scores from quiz answers
    const calculatedScores = calculateQuizScores(quizAnswers as number[]);
    setScores(calculatedScores);
    createProfile(calculatedScores, 'quiz');
  };

  const createProfile = (discScores: DISCScore, inputMethod: 'manual' | 'quiz') => {
    const dominantTraits = getDominantTraits(discScores);
    const profileType = determineProfileType(discScores);

    const traitDescriptions = {
      dominance: analyzeTrait('dominance', discScores.dominance),
      influence: analyzeTrait('influence', discScores.influence),
      steadiness: analyzeTrait('steadiness', discScores.steadiness),
      conscientiousness: analyzeTrait('conscientiousness', discScores.conscientiousness)
    };

    const workStyles = generateWorkStyles(discScores);
    const idealEnvironments = generateIdealEnvironments(discScores);

    const newProfile: DISCProfile = {
      sessionId: generateSessionId(),
      createdAt: new Date(),
      inputMethod,
      scores: discScores,
      dominantTraits,
      profileType,
      traitDescriptions,
      workStyles,
      idealEnvironments,
      completedScenarios: []
    };

    setProfile(newProfile);
  };

  const addScenarioResult = (result: ScenarioResult) => {
    setScenarioResults([...scenarioResults, result]);
  };

  const finalizeProfile = () => {
    if (profile) {
      const finalProfile = {
        ...profile,
        completedScenarios: scenarioResults
      };
      setProfile(finalProfile);
      saveDISCProfile(finalProfile);
    }
  };

  const loadExistingProfile = () => {
    const loaded = loadDISCProfile();
    if (loaded) {
      setProfile(loaded);
      setScores(loaded.scores);
      setScenarioResults(loaded.completedScenarios);
    }
  };

  const clearProfile = () => {
    setScores(null);
    setQuizAnswers(new Array(quizQuestions.length).fill(undefined));
    setCurrentQuizIndex(0);
    setProfile(null);
    setScenarioResults([]);
  };

  const isQuizComplete = quizAnswers.every(answer => answer !== undefined);

  const value: DISCExplorerContextType = {
    scores,
    quizAnswers,
    currentQuizIndex,
    profile,
    scenarioResults,
    setScoresManually,
    setQuizAnswer,
    nextQuestion,
    previousQuestion,
    completeQuiz,
    addScenarioResult,
    finalizeProfile,
    loadExistingProfile,
    clearProfile,
    quizQuestions,
    isQuizComplete
  };

  return (
    <DISCExplorerContext.Provider value={value}>
      {children}
    </DISCExplorerContext.Provider>
  );
}

export function useDISCExplorer() {
  const context = useContext(DISCExplorerContext);
  if (context === undefined) {
    throw new Error('useDISCExplorer must be used within a DISCExplorerProvider');
  }
  return context;
}
