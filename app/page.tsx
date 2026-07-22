'use client';

import Link from 'next/link';
import { courses } from '@/app/lib/courses';
import CourseCard from '@/app/components/CourseCard';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-6">Learn Anything, Anytime, Anywhere</h1>
            <p className="text-xl mb-8 text-indigo-100">
              Access thousands of courses from industry experts and advance your skills.
            </p>
            <Link href="/courses" className="btn-primary">
              Explore Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Courses</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {courses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/courses" className="btn-primary">
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-20">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">5+</div>
              <p className="text-gray-700">Courses</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">28K+</div>
              <p className="text-gray-700">Students</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">5</div>
              <p className="text-gray-700">Expert Instructors</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">4.8★</div>
              <p className="text-gray-700">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-indigo-600 text-white py-20">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-indigo-100">Join thousands of students already learning on our platform.</p>
          <Link href="/courses" className="inline-block px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
