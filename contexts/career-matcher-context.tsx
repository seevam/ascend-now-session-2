'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CareerForMatching, CareerMatch, PersonalityFitScore } from '@/types/career-matching';
import { CombinedPersonalityProfile } from '@/types/disc-personality';
import { loadDISCProfile } from '@/lib/disc-utils';
import {
  calculateAllMatches,
  getTopMatches,
  generateRecommendations,
  generateMatchingInsights
} from '@/lib/matching-algorithm';

interface CareerMatcherContextType {
  // State
  selectedCareers: CareerForMatching[];
  currentCareerIndex: number;
  userRatings: Record<string, number>;
  personalityProfile: CombinedPersonalityProfile | null;
  fitScores: PersonalityFitScore[];
  careerMatch: CareerMatch | null;

  // Actions
  addCareer: (career: CareerForMatching) => void;
  removeCareer: (careerId: string) => void;
  setUserRating: (careerId: string, rating: number) => void;
  nextCareer: () => void;
  previousCareer: () => void;
  calculateMatches: () => void;
  loadPersonalityProfile: () => void;
}

const CareerMatcherContext = createContext<CareerMatcherContextType | undefined>(undefined);

export function CareerMatcherProvider({ children }: { children: ReactNode }) {
  const [selectedCareers, setSelectedCareers] = useState<CareerForMatching[]>([]);
  const [currentCareerIndex, setCurrentCareerIndex] = useState(0);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});
  const [personalityProfile, setPersonalityProfile] = useState<CombinedPersonalityProfile | null>(
    null
  );
  const [fitScores, setFitScores] = useState<PersonalityFitScore[]>([]);
  const [careerMatch, setCareerMatch] = useState<CareerMatch | null>(null);

  useEffect(() => {
    loadPersonalityProfile();
  }, []);

  const loadPersonalityProfile = () => {
    const discProfile = loadDISCProfile();
    if (discProfile) {
      setPersonalityProfile({
        disc: discProfile,
        integrationInsights: []
      });
    }
  };

  const addCareer = (career: CareerForMatching) => {
    if (!selectedCareers.find(c => c.id === career.id)) {
      setSelectedCareers([...selectedCareers, career]);
    }
  };

  const removeCareer = (careerId: string) => {
    setSelectedCareers(selectedCareers.filter(c => c.id !== careerId));
  };

  const setUserRating = (careerId: string, rating: number) => {
    setUserRatings(prev => ({ ...prev, [careerId]: rating }));
  };

  const nextCareer = () => {
    if (currentCareerIndex < selectedCareers.length - 1) {
      setCurrentCareerIndex(currentCareerIndex + 1);
    }
  };

  const previousCareer = () => {
    if (currentCareerIndex > 0) {
      setCurrentCareerIndex(currentCareerIndex - 1);
    }
  };

  const calculateMatches = () => {
    if (!personalityProfile) return;

    const scores = calculateAllMatches(selectedCareers, personalityProfile);
    setFitScores(scores);

    const topMatches = getTopMatches(scores, 3);
    const recommendations = generateRecommendations(
      scores,
      selectedCareers,
      personalityProfile.disc
    );
    const insights = generateMatchingInsights(scores, personalityProfile.disc);

    const match: CareerMatch = {
      sessionId: `career_match_${Date.now()}`,
      createdAt: new Date(),
      personalityProfile,
      selectedCareers,
      fitScores: scores,
      topMatches: selectedCareers.filter(c => topMatches.some(t => t.careerId === c.id)),
      recommendations,
      insights,
      userRatings
    };

    setCareerMatch(match);
  };

  const value: CareerMatcherContextType = {
    selectedCareers,
    currentCareerIndex,
    userRatings,
    personalityProfile,
    fitScores,
    careerMatch,
    addCareer,
    removeCareer,
    setUserRating,
    nextCareer,
    previousCareer,
    calculateMatches,
    loadPersonalityProfile
  };

  return <CareerMatcherContext.Provider value={value}>{children}</CareerMatcherContext.Provider>;
}

export function useCareerMatcher() {
  const context = useContext(CareerMatcherContext);
  if (context === undefined) {
    throw new Error('useCareerMatcher must be used within a CareerMatcherProvider');
  }
  return context;
}
