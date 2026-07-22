'use client';

import { Lesson } from '@/app/lib/courses';
import { useState } from 'react';
import { completeLesson, getUserId } from '@/app/lib/progress';
import QuizLesson from '@/app/components/QuizLesson';

export default function LessonViewer({
  lesson,
  courseId,
  onLessonComplete,
}: {
  lesson: Lesson;
  courseId: string;
  onLessonComplete: () => void;
}) {
  const [isCompleted, setIsCompleted] = useState(false);
  const userId = getUserId();

  const handleMarkComplete = () => {
    completeLesson(userId, courseId, lesson.id);
    setIsCompleted(true);
    onLessonComplete();
  };

  if (lesson.type === 'quiz') {
    return (
      <QuizLesson
        lesson={lesson}
        courseId={courseId}
        onQuizComplete={handleMarkComplete}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Video Player */}
      {lesson.type === 'video' && (
        <div className="aspect-video bg-black">
          <iframe
            width="100%"
            height="100%"
            src={lesson.content}
            title={lesson.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* Lesson Content */}
      <div className="p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
          <p className="text-gray-500">Duration: {lesson.duration} minutes</p>
        </div>

        {lesson.type === 'text' && (
          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{lesson.content}</p>
          </div>
        )}

        {/* Mark Complete Button */}
        <button
          onClick={handleMarkComplete}
          className={`${
            isCompleted
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-indigo-600 hover:bg-indigo-700'
          } text-white px-6 py-3 rounded-lg font-semibold transition-colors`}
        >
          {isCompleted ? '✓ Completed' : 'Mark as Complete'}
        </button>
      </div>
    </div>
  );
}
