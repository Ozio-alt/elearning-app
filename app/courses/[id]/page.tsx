'use client';

import { useState, useEffect } from 'react';
import { getCourseById } from '@/app/lib/courses';
import { getProgress, getProgressPercentage, getUserId } from '@/app/lib/progress';
import LessonViewer from '@/app/components/LessonViewer';
import { useParams } from 'next/navigation';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const [course, setCourse] = useState<any>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [loading, setLoading] = useState(true);

  const userId = getUserId();

  useEffect(() => {
    const foundCourse = getCourseById(courseId);
    if (foundCourse) {
      setCourse(foundCourse);
      setSelectedLessonId(foundCourse.lessons[0].id);
      const progress = getProgressPercentage(userId, courseId, foundCourse.lessons.length);
      setProgressPercentage(progress);
    }
    setLoading(false);
  }, [courseId, userId]);

  if (loading) {
    return <div className="container py-20 text-center">Loading...</div>;
  }

  if (!course) {
    return <div className="container py-20 text-center">Course not found</div>;
  }

  const selectedLesson = course.lessons.find((l: any) => l.id === selectedLessonId);
  const progress = getProgress(userId, courseId);

  const handleLessonComplete = () => {
    const newProgress = getProgressPercentage(userId, courseId, course.lessons.length);
    setProgressPercentage(newProgress);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        {/* Course Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-xl text-gray-600 mb-4">{course.description}</p>
          <div className="flex gap-6 mb-6 flex-wrap">
            <div>
              <span className="text-gray-600">Instructor:</span>
              <p className="font-semibold">{course.instructor}</p>
            </div>
            <div>
              <span className="text-gray-600">Rating:</span>
              <p className="font-semibold">★ {course.rating} ({course.students} students)</p>
            </div>
            <div>
              <span className="text-gray-600">Progress:</span>
              <p className="font-semibold">{progressPercentage}%</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Lesson Viewer */}
          <div className="lg:col-span-2">
            {selectedLesson && (
              <LessonViewer
                lesson={selectedLesson}
                courseId={courseId}
                onLessonComplete={handleLessonComplete}
              />
            )}
          </div>

          {/* Lessons Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Lessons</h2>
              <div className="space-y-2">
                {course.lessons.map((lesson: any) => {
                  const isCompleted = progress.completedLessons.includes(lesson.id);
                  const isSelected = selectedLessonId === lesson.id;

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setSelectedLessonId(lesson.id)}
                      className={`w-full text-left p-4 rounded-lg transition-all ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="font-semibold">{lesson.title}</div>
                          <div
                            className={`text-sm ${
                              isSelected ? 'text-indigo-100' : 'text-gray-600'
                            }`}
                          >
                            {lesson.duration} min • {lesson.type}
                          </div>
                        </div>
                        {isCompleted && (
                          <span className="text-lg" title="Completed">
                            ✓
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
