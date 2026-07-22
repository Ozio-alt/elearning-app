'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container flex justify-between items-center h-16">
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          ELearning
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <Link href="/" className="text-gray-700 hover:text-indigo-600 transition">
            Home
          </Link>
          <Link href="/courses" className="text-gray-700 hover:text-indigo-600 transition">
            Courses
          </Link>
          <Link href="/dashboard" className="text-gray-700 hover:text-indigo-600 transition">
            Dashboard
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span className="w-6 h-0.5 bg-gray-700"></span>
          <span className="w-6 h-0.5 bg-gray-700"></span>
          <span className="w-6 h-0.5 bg-gray-700"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">
            Home
          </Link>
          <Link href="/courses" className="block px-4 py-2 hover:bg-gray-100">
            Courses
          </Link>
          <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100">
            Dashboard
          </Link>
        </div>
      )}
    </nav>
  );
}
