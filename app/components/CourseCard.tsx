'use client';

import Link from 'next/link';
import { Course } from '@/app/lib/courses';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/courses/${course.id}`}>
      <div className="course-card cursor-pointer">
        <div className="relative h-40 w-full bg-gray-200 overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="badge">{course.category}</span>
            <span className="text-yellow-500 font-semibold">★ {course.rating}</span>
          </div>
          <h3 className="text-lg font-bold mb-2 line-clamp-2">{course.title}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{course.instructor}</span>
            <span>{course.students.toLocaleString()} students</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
