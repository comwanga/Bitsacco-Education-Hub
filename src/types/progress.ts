// Progress tracking types for Bitcoin Education Hub

export interface LessonProgress {
  lessonId: string;
  moduleId: string;
  trackId: string;
  completed: boolean;
  completedAt?: number;
  lastAccessedAt: number;
  timeSpent: number; // minutes
  bookmarked: boolean;
  notes?: string;
}

export interface ModuleProgress {
  moduleId: string;
  trackId: string;
  completedLessons: number;
  totalLessons: number;
  percentComplete: number;
  startedAt?: number;
  completedAt?: number;
  certificateEarned: boolean;
}

export interface TrackProgress {
  trackId: string;
  completedModules: number;
  totalModules: number;
  percentComplete: number;
  currentModuleId?: string;
  startedAt?: number;
  completedAt?: number;
}

export interface UserProgress {
  userId: string;
  lastActive: number;
  totalLessonsCompleted: number;
  totalTimeSpent: number; // minutes
  tracks: Record<string, TrackProgress>;
  modules: Record<string, ModuleProgress>;
  lessons: Record<string, LessonProgress>;
  certificates: string[];
  currentLesson?: {
    trackId: string;
    moduleId: string;
    lessonId: string;
  };
}
