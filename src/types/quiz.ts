// Quiz system types for interactive learning assessments

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'code';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  description: string;
  passingScore: number; // percentage
  questions: QuizQuestion[];
  timeLimit?: number; // seconds (optional)
}

export interface QuizAttempt {
  quizId: string;
  lessonId: string;
  startedAt: number;
  completedAt?: number;
  answers: Record<string, string | number>;
  score: number;
  passed: boolean;
  timeSpent: number; // seconds
}

export interface QuizProgress {
  [quizId: string]: {
    attempts: QuizAttempt[];
    bestScore: number;
    completed: boolean;
    lastAttemptAt: number;
  };
}
