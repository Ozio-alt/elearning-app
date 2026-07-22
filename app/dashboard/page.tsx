'use client';

import { useState, useEffect } from 'react';
import { getCourseById } from '@/app/lib/courses';
import { getAllUserProgress, getUserId, getProgressPercentage } from '@/app/lib/progress';
import Link from 'next/link';

export default function DashboardPage() {
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = getUserId();

  useEffect(() => {
    const userProgress = getAllUserProgress(userId);
    const enrolled = userProgress.map((progress) => {
      const course = getCourseById(progress.courseId);
      const progressPercentage = getProgressPercentage(
        userId,
        progress.courseId,
        course?.lessons.length || 1
      );
      return { ...course, progressPercentage, completedLessons: progress.completedLessons };
    });
    setEnrolledCourses(enrolled);
    setLoading(false);
  }, [userId]);

  if (loading) {
    return <div className="container py-20 text-center">Loading...</div>;
  }

  const totalCompletedLessons = enrolledCourses.reduce(
    (sum, course) => sum + (course.completedLessons?.length || 0),
    0
  );

  const totalLessonHours = Math.round(
    enrolledCourses.reduce((sum, course) => {
      const hours = (course.completedLessons || []).reduce((lessonSum: number, lessonId: string) => {
        const lesson = course.lessons.find((l: any) => l.id === lessonId);
        return lessonSum + (lesson?.duration || 0);
      }, 0);
      return sum + hours;
    }, 0) / 60
  );

  const avgProgress =
    enrolledCourses.length > 0
      ? Math.round(
          enrolledCourses.reduce((sum, course) => sum + course.progressPercentage, 0) /
            enrolledCourses.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <p className="text-gray-600 mb-2">Courses in Progress</p>
            <div className="text-3xl font-bold text-indigo-600">{enrolledCourses.length}</div>
          </div>
          <div className="card">
            <p className="text-gray-600 mb-2">Lessons Completed</p>
            <div className="text-3xl font-bold text-indigo-600">{totalCompletedLessons}</div>
          </div>
          <div className="card">
            <p className="text-gray-600 mb-2">Average Progress</p>
            <div className="text-3xl font-bold text-indigo-600">{avgProgress}%</div>
          </div>
          <div className="card">
            <p className="text-gray-600 mb-2">Learning Hours</p>
            <div className="text-3xl font-bold text-indigo-600">{totalLessonHours}h</div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <h2 className="text-2xl font-bold mb-6">Your Courses</h2>
        {enrolledCourses.length > 0 ? (
          <div className="space-y-6">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="card">
                <div className="grid md:grid-cols-4 gap-6 items-center">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                    <p className="text-gray-600">{course.instructor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Progress</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: `${course.progressPercentage}%` }}
                      ></div>
                    </div>
                    <p className="text-sm font-semibold mt-2">{course.progressPercentage}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Lessons</p>
                    <p className="text-lg font-bold text-indigo-600">
                      {course.completedLessons?.length || 0} / {course.lessons?.length || 0}
                    </p>
                  </div>
                  <div>
                    <Link href={`/courses/${course.id}`} className="btn-primary block text-center">
                      Continue
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-xl text-gray-600 mb-6">You haven't started any courses yet.</p>
            <Link href="/courses" className="btn-primary">
              Explore Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
