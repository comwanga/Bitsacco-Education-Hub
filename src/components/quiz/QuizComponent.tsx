import React, { useState, useEffect } from 'react';
import { Quiz, QuizAttempt } from '../../types/quiz';

interface QuizComponentProps {
  quiz: Quiz;
  onComplete: (attempt: QuizAttempt) => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({ quiz, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(Date.now());
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit || 0);

  useEffect(() => {
    if (quiz.timeLimit && timeLeft > 0 && !showResults) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, showResults, quiz.timeLimit]);

  const handleAnswer = (questionId: string, answer: string | number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = (): { score: number; passed: boolean } => {
    let correct = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    const score = (correct / quiz.questions.length) * 100;
    const passed = score >= quiz.passingScore;
    return { score, passed };
  };

  const handleSubmit = () => {
    const { score, passed } = calculateScore();
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    const attempt: QuizAttempt = {
      quizId: quiz.id,
      lessonId: quiz.lessonId,
      startedAt: startTime,
      completedAt: Date.now(),
      answers,
      score,
      passed,
      timeSpent
    };

    // For now, just trigger onComplete - quiz tracking will be added later
    setShowResults(true);
    onComplete(attempt);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const { score, passed } = calculateScore();
    const correctAnswers = quiz.questions.filter(q => answers[q.id] === q.correctAnswer).length;

    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center mb-6">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
            passed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            <span className={`text-4xl ${passed ? 'text-green-600' : 'text-red-600'}`}>
              {passed ? '✓' : '✗'}
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-2">
            {passed ? 'Quiz Passed!' : 'Keep Learning'}
          </h2>
          <p className="text-gray-600">
            You scored {score.toFixed(1)}% ({correctAnswers}/{quiz.questions.length} correct)
          </p>
        </div>

        <div className="space-y-4">
          {quiz.questions.map((question, idx) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div key={question.id} className={`p-4 rounded-lg border-2 ${
                isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
              }`}>
                <div className="flex items-start gap-3 mb-2">
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                    isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium mb-2">{question.question}</p>
                    {!isCorrect && (
                      <div className="space-y-1 text-sm">
                        <p className="text-red-700">
                          Your answer: {question.options?.[userAnswer as number] || userAnswer}
                        </p>
                        <p className="text-green-700">
                          Correct answer: {question.options?.[question.correctAnswer as number] || question.correctAnswer}
                        </p>
                      </div>
                    )}
                    <p className="text-sm text-gray-600 mt-2 italic">{question.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => {
              setCurrentQuestion(0);
              setAnswers({});
              setShowResults(false);
              setTimeLeft(quiz.timeLimit || 0);
            }}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry Quiz
          </button>
          <button
            onClick={() => window.history.back()}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Back to Lesson
          </button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{quiz.title}</h2>
          {quiz.timeLimit && timeLeft > 0 && (
            <div className={`px-4 py-2 rounded-lg font-mono text-lg ${
              timeLeft < 60 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
            }`}>
              ⏱️ {formatTime(timeLeft)}
            </div>
          )}
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-sm text-gray-600">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </p>
      </div>

      {/* Question */}
      <div className="mb-8">
        <div className="flex items-start gap-3 mb-6">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            {currentQuestion + 1}
          </span>
          <div className="flex-1">
            <p className="text-lg font-medium mb-2">{question.question}</p>
            <div className="flex items-center gap-3 text-sm">
              <span className={`px-2 py-1 rounded ${
                question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {question.difficulty}
              </span>
              <span className="text-gray-600">{question.points} points</span>
            </div>
          </div>
        </div>

        {/* Answer Options */}
        <div className="space-y-3">
          {question.type === 'multiple-choice' && question.options && (
            question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(question.id, idx)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  answers[question.id] === idx
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[question.id] === idx
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300'
                  }`}>
                    {answers[question.id] === idx && (
                      <span className="text-white text-sm">✓</span>
                    )}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            ))
          )}

          {question.type === 'true-false' && (
            <>
              <button
                onClick={() => handleAnswer(question.id, 'true')}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  answers[question.id] === 'true'
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[question.id] === 'true'
                      ? 'border-green-600 bg-green-600'
                      : 'border-gray-300'
                  }`}>
                    {answers[question.id] === 'true' && (
                      <span className="text-white text-sm">✓</span>
                    )}
                  </span>
                  <span className="font-medium">True</span>
                </div>
              </button>
              <button
                onClick={() => handleAnswer(question.id, 'false')}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  answers[question.id] === 'false'
                    ? 'border-red-600 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[question.id] === 'false'
                      ? 'border-red-600 bg-red-600'
                      : 'border-gray-300'
                  }`}>
                    {answers[question.id] === 'false' && (
                      <span className="text-white text-sm">✓</span>
                    )}
                  </span>
                  <span className="font-medium">False</span>
                </div>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        
        {currentQuestion < quiz.questions.length - 1 ? (
          <button
            onClick={handleNext}
            disabled={!answers[question.id]}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next Question
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < quiz.questions.length}
            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Submit Quiz
          </button>
        )}
      </div>

      {/* Answer Status */}
      <div className="mt-6 flex items-center gap-2 flex-wrap">
        {quiz.questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => setCurrentQuestion(idx)}
            className={`w-10 h-10 rounded-lg font-medium transition-all ${
              idx === currentQuestion
                ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                : answers[q.id] !== undefined
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};
