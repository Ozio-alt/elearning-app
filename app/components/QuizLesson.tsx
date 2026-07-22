'use client';

import { Lesson } from '@/app/lib/courses';
import { useState } from 'react';
import { saveQuizScore, getUserId } from '@/app/lib/progress';

type QuizQuestion = {
  question: string;
  options: string[];
  correct: number;
};

export default function QuizLesson({
  lesson,
  courseId,
  onQuizComplete,
}: {
  lesson: Lesson;
  courseId: string;
  onQuizComplete: () => void;
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const userId = getUserId();

  const questions: QuizQuestion[] = JSON.parse(lesson.content);

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correct) {
        score++;
      }
    });
    const percentage = Math.round((score / questions.length) * 100);
    saveQuizScore(userId, courseId, lesson.id, percentage);
    setShowResults(true);
  };

  const question = questions[currentQuestion];
  const score = Math.round(
    (selectedAnswers.filter((ans, i) => ans === questions[i].correct).length /
      questions.length) *
      100
  );

  if (showResults) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
        <div className="mb-8">
          <div className="text-6xl font-bold text-indigo-600 mb-2">{score}%</div>
          <p className="text-xl text-gray-700">
            You got{' '}
            <span className="font-bold">
              {selectedAnswers.filter((ans, i) => ans === questions[i].correct).length}
            </span>{' '}
            out of <span className="font-bold">{questions.length}</span> correct
          </p>
        </div>
        <button
          onClick={onQuizComplete}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>
        <p className="text-gray-600 mt-2">
          Question {currentQuestion + 1} of {questions.length}
        </p>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6">{question.question}</h2>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelectAnswer(index)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedAnswers[currentQuestion] === index
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-400 transition-colors"
        >
          Previous
        </button>

        {currentQuestion < questions.length - 1 ? (
          <button
            onClick={handleNext}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
