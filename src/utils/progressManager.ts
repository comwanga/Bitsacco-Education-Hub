// Progress tracking and persistence manager

import { UserProgress } from '../types/progress';

export class ProgressManager {
  private static STORAGE_KEY = 'bitcoin-education-progress';
  private static VERSION = '1.0';

  /**
   * Initialize progress for new user
   */
  static initializeProgress(): UserProgress {
    return {
      userId: this.generateUserId(),
      lastActive: Date.now(),
      totalLessonsCompleted: 0,
      totalTimeSpent: 0,
      tracks: {},
      modules: {},
      lessons: {},
      certificates: [],
    };
  }

  /**
   * Load progress from localStorage
   */
  static loadProgress(): UserProgress | null {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (!stored) return null;
      
      const data = JSON.parse(stored);
      
      // Validate version
      if (data.version !== this.VERSION) {
        console.warn('Progress version mismatch, migrating...');
        return this.migrateProgress(data);
      }
      
      return data.progress;
    } catch (error) {
      console.error('Failed to load progress:', error);
      return null;
    }
  }

  /**
   * Save progress to localStorage
   */
  static saveProgress(progress: UserProgress): void {
    try {
      const data = {
        version: this.VERSION,
        progress,
        savedAt: Date.now(),
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save progress:', error);
      
      // Handle quota exceeded error
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.warn('localStorage quota exceeded, clearing old data...');
        this.clearOldProgress();
      }
    }
  }

  /**
   * Mark lesson as complete
   */
  static completeLesson(
    progress: UserProgress,
    trackId: string,
    moduleId: string,
    lessonId: string,
    timeSpent: number
  ): UserProgress {
    const lessonKey = `${trackId}-${moduleId}-${lessonId}`;
    
    // Update or create lesson progress
    const existingLesson = progress.lessons[lessonKey];
    progress.lessons[lessonKey] = {
      lessonId,
      moduleId,
      trackId,
      completed: true,
      completedAt: Date.now(),
      lastAccessedAt: Date.now(),
      timeSpent: (existingLesson?.timeSpent || 0) + timeSpent,
      bookmarked: existingLesson?.bookmarked || false,
      notes: existingLesson?.notes,
    };

    // Update current lesson
    progress.currentLesson = { trackId, moduleId, lessonId };

    // Recalculate module progress
    progress = this.updateModuleProgress(progress, trackId, moduleId);

    // Recalculate track progress
    progress = this.updateTrackProgress(progress, trackId);

    // Update totals
    progress.totalLessonsCompleted = Object.values(progress.lessons)
      .filter(l => l.completed).length;
    progress.totalTimeSpent += timeSpent;
    progress.lastActive = Date.now();

    return progress;
  }

  /**
   * Toggle bookmark for a lesson
   */
  static toggleBookmark(
    progress: UserProgress,
    trackId: string,
    moduleId: string,
    lessonId: string
  ): UserProgress {
    const lessonKey = `${trackId}-${moduleId}-${lessonId}`;
    
    if (progress.lessons[lessonKey]) {
      progress.lessons[lessonKey].bookmarked = !progress.lessons[lessonKey].bookmarked;
    } else {
      // Create lesson progress if doesn't exist
      progress.lessons[lessonKey] = {
        lessonId,
        moduleId,
        trackId,
        completed: false,
        lastAccessedAt: Date.now(),
        timeSpent: 0,
        bookmarked: true,
      };
    }
    
    progress.lastActive = Date.now();
    return progress;
  }

  /**
   * Update last accessed time for a lesson
   */
  static accessLesson(
    progress: UserProgress,
    trackId: string,
    moduleId: string,
    lessonId: string
  ): UserProgress {
    const lessonKey = `${trackId}-${moduleId}-${lessonId}`;
    
    if (progress.lessons[lessonKey]) {
      progress.lessons[lessonKey].lastAccessedAt = Date.now();
    } else {
      progress.lessons[lessonKey] = {
        lessonId,
        moduleId,
        trackId,
        completed: false,
        lastAccessedAt: Date.now(),
        timeSpent: 0,
        bookmarked: false,
      };
    }
    
    progress.currentLesson = { trackId, moduleId, lessonId };
    progress.lastActive = Date.now();
    return progress;
  }

  /**
   * Calculate and update module progress
   */
  private static updateModuleProgress(
    progress: UserProgress,
    trackId: string,
    moduleId: string
  ): UserProgress {
    const moduleKey = `${trackId}-${moduleId}`;
    
    // Count completed lessons in this module
    const moduleLessons = Object.values(progress.lessons).filter(
      l => l.trackId === trackId && l.moduleId === moduleId
    );
    
    const completedCount = moduleLessons.filter(l => l.completed).length;
    const totalCount = moduleLessons.length;
    
    // Get module from data to find total lesson count
    // For now, use what we have in progress
    const percentComplete = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    
    progress.modules[moduleKey] = {
      moduleId,
      trackId,
      completedLessons: completedCount,
      totalLessons: totalCount,
      percentComplete,
      startedAt: progress.modules[moduleKey]?.startedAt || Date.now(),
      completedAt: percentComplete === 100 ? Date.now() : undefined,
      certificateEarned: false, // Will implement certificate logic later
    };
    
    return progress;
  }

  /**
   * Calculate and update track progress
   */
  private static updateTrackProgress(
    progress: UserProgress,
    trackId: string
  ): UserProgress {
    // Count modules in this track
    const trackModules = Object.values(progress.modules).filter(
      m => m.trackId === trackId
    );
    
    const completedModules = trackModules.filter(m => m.percentComplete === 100).length;
    const totalModules = trackModules.length;
    
    const percentComplete = totalModules > 0 
      ? Math.round((completedModules / totalModules) * 100) 
      : 0;
    
    progress.tracks[trackId] = {
      trackId,
      completedModules,
      totalModules,
      percentComplete,
      startedAt: progress.tracks[trackId]?.startedAt || Date.now(),
      completedAt: percentComplete === 100 ? Date.now() : undefined,
    };
    
    return progress;
  }

  /**
   * Get module progress percentage
   */
  static getModuleProgress(
    progress: UserProgress,
    trackId: string,
    moduleId: string,
    totalLessonsInModule: number
  ): number {
    // Count completed lessons in this module
    const completedLessons = Object.values(progress.lessons).filter(
      l => l.trackId === trackId && l.moduleId === moduleId && l.completed
    ).length;
    
    return totalLessonsInModule > 0 
      ? Math.round((completedLessons / totalLessonsInModule) * 100) 
      : 0;
  }

  /**
   * Get track progress percentage
   */
  static getTrackProgress(
    progress: UserProgress,
    trackId: string,
    totalModulesInTrack: number
  ): number {
    const trackModules = Object.values(progress.modules).filter(
      m => m.trackId === trackId
    );
    
    const completedModules = trackModules.filter(m => m.percentComplete === 100).length;
    
    return totalModulesInTrack > 0 
      ? Math.round((completedModules / totalModulesInTrack) * 100) 
      : 0;
  }

  /**
   * Check if lesson is completed
   */
  static isLessonCompleted(
    progress: UserProgress,
    trackId: string,
    moduleId: string,
    lessonId: string
  ): boolean {
    const lessonKey = `${trackId}-${moduleId}-${lessonId}`;
    return progress.lessons[lessonKey]?.completed || false;
  }

  /**
   * Check if lesson is bookmarked
   */
  static isLessonBookmarked(
    progress: UserProgress,
    trackId: string,
    moduleId: string,
    lessonId: string
  ): boolean {
    const lessonKey = `${trackId}-${moduleId}-${lessonId}`;
    return progress.lessons[lessonKey]?.bookmarked || false;
  }

  /**
   * Export progress as JSON
   */
  static exportProgress(): string {
    const progress = this.loadProgress();
    return JSON.stringify(progress, null, 2);
  }

  /**
   * Import progress from JSON
   */
  static importProgress(jsonString: string): boolean {
    try {
      const progress = JSON.parse(jsonString) as UserProgress;
      this.saveProgress(progress);
      return true;
    } catch (error) {
      console.error('Failed to import progress:', error);
      return false;
    }
  }

  /**
   * Reset all progress
   */
  static resetProgress(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Clear old progress data (for quota management)
   */
  private static clearOldProgress(): void {
    // Keep essential data, remove notes and other extras
    const progress = this.loadProgress();
    if (progress) {
      Object.values(progress.lessons).forEach(lesson => {
        delete lesson.notes;
      });
      this.saveProgress(progress);
    }
  }

  /**
   * Migrate progress from old version
   */
  private static migrateProgress(_data: any): UserProgress {
    // For now, just return fresh progress
    // Future: Add migration logic for version changes
    console.warn('Migration not implemented, starting fresh');
    return this.initializeProgress();
  }

  /**
   * Generate unique user ID
   */
  private static generateUserId(): string {
    return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
