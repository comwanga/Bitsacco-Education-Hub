// Progress Context for Bitcoin Education Hub

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProgress } from '../types/progress';
import { ProgressManager } from '../utils/progressManager';

interface ProgressContextValue {
  progress: UserProgress;
  isLessonCompleted: (trackId: string, moduleId: string, lessonId: string) => boolean;
  isLessonBookmarked: (trackId: string, moduleId: string, lessonId: string) => boolean;
  completeLesson: (trackId: string, moduleId: string, lessonId: string, timeSpent: number) => void;
  toggleBookmark: (trackId: string, moduleId: string, lessonId: string) => void;
  accessLesson: (trackId: string, moduleId: string, lessonId: string) => void;
  getModuleProgress: (trackId: string, moduleId: string, totalLessons: number) => number;
  getTrackProgress: (trackId: string, totalModules: number) => number;
  resetProgress: () => void;
  exportProgress: () => string;
  importProgress: (json: string) => boolean;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    return ProgressManager.loadProgress() || ProgressManager.initializeProgress();
  });

  // Auto-save on changes (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      ProgressManager.saveProgress(progress);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [progress]);

  const completeLesson = (
    trackId: string,
    moduleId: string,
    lessonId: string,
    timeSpent: number
  ) => {
    setProgress(prev => ProgressManager.completeLesson(prev, trackId, moduleId, lessonId, timeSpent));
  };

  const toggleBookmark = (trackId: string, moduleId: string, lessonId: string) => {
    setProgress(prev => ProgressManager.toggleBookmark(prev, trackId, moduleId, lessonId));
  };

  const accessLesson = (trackId: string, moduleId: string, lessonId: string) => {
    setProgress(prev => ProgressManager.accessLesson(prev, trackId, moduleId, lessonId));
  };

  const isLessonCompleted = (trackId: string, moduleId: string, lessonId: string): boolean => {
    return ProgressManager.isLessonCompleted(progress, trackId, moduleId, lessonId);
  };

  const isLessonBookmarked = (trackId: string, moduleId: string, lessonId: string): boolean => {
    return ProgressManager.isLessonBookmarked(progress, trackId, moduleId, lessonId);
  };

  const getModuleProgress = (trackId: string, moduleId: string, totalLessons: number): number => {
    return ProgressManager.getModuleProgress(progress, trackId, moduleId, totalLessons);
  };

  const getTrackProgress = (trackId: string, totalModules: number): number => {
    return ProgressManager.getTrackProgress(progress, trackId, totalModules);
  };

  const resetProgress = () => {
    ProgressManager.resetProgress();
    setProgress(ProgressManager.initializeProgress());
  };

  const exportProgress = (): string => {
    return ProgressManager.exportProgress();
  };

  const importProgress = (json: string): boolean => {
    const success = ProgressManager.importProgress(json);
    if (success) {
      const imported = ProgressManager.loadProgress();
      if (imported) setProgress(imported);
    }
    return success;
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLessonCompleted,
        isLessonBookmarked,
        completeLesson,
        toggleBookmark,
        accessLesson,
        getModuleProgress,
        getTrackProgress,
        resetProgress,
        exportProgress,
        importProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
};
