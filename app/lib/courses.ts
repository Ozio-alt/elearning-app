export type Lesson = {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz';
  content: string;
  duration: number;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  lessons: Lesson[];
  category: string;
  instructor: string;
  rating: number;
  students: number;
};

export const courses: Course[] = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React, including components, hooks, and state management. Perfect for beginners.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop',
    category: 'Programming',
    instructor: 'Sarah Chen',
    rating: 4.8,
    students: 5420,
    lessons: [
      {
        id: 'l1',
        title: 'What is React?',
        type: 'text',
        content: 'React is a JavaScript library for building user interfaces with reusable components. It uses a declarative approach, making your code more predictable and easier to debug.',
        duration: 10,
      },
      {
        id: 'l2',
        title: 'Components & JSX',
        type: 'video',
        content: 'https://www.youtube.com/embed/dQw4w9wgxcQ',
        duration: 15,
      },
      {
        id: 'l3',
        title: 'State & Props',
        type: 'text',
        content: 'Props are used to pass data down from parent to child components. State is used to manage data that can change over time within a component.',
        duration: 12,
      },
      {
        id: 'l4',
        title: 'React Hooks',
        type: 'video',
        content: 'https://www.youtube.com/embed/dQw4w9wgxcQ',
        duration: 20,
      },
      {
        id: 'l5',
        title: 'React Basics Quiz',
        type: 'quiz',
        content: JSON.stringify([
          {
            question: 'What is React?',
            options: ['A JavaScript library for building UIs', 'A Python framework', 'A database', 'A CSS preprocessor'],
            correct: 0,
          },
          {
            question: 'What are the core building blocks of React?',
            options: ['Functions', 'Classes', 'Components', 'All of the above'],
            correct: 3,
          },
          {
            question: 'How do you pass data to a child component?',
            options: ['Using state', 'Using props', 'Using context', 'Using local storage'],
            correct: 1,
          },
        ]),
        duration: 10,
      },
    ],
  },
  {
    id: '2',
    title: 'JavaScript Advanced Concepts',
    description: 'Master advanced JavaScript including async/await, closures, prototypes, and modern ES6+ features.',
    thumbnail: 'https://images.unsplash.com/photo-1579468118864-1c238e90dd30?w=500&h=300&fit=crop',
    category: 'Programming',
    instructor: 'John Doe',
    rating: 4.9,
    students: 8320,
    lessons: [
      {
        id: 'l6',
        title: 'Closures',
        type: 'text',
        content: 'A closure is a function that has access to the outer (enclosing) function\'s scope. Closures are created every time a function is created.',
        duration: 15,
      },
      {
        id: 'l7',
        title: 'Async/Await',
        type: 'video',
        content: 'https://www.youtube.com/embed/dQw4w9wgxcQ',
        duration: 18,
      },
      {
        id: 'l8',
        title: 'Promises',
        type: 'text',
        content: 'A Promise is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value.',
        duration: 12,
      },
      {
        id: 'l9',
        title: 'JavaScript Advanced Quiz',
        type: 'quiz',
        content: JSON.stringify([
          {
            question: 'What is a closure?',
            options: ['A function that closes', 'A function with access to outer scope', 'A syntax error', 'A type of loop'],
            correct: 1,
          },
          {
            question: 'What does async/await do?',
            options: ['Speeds up the code', 'Makes code wait for promises', 'Replaces callbacks', 'Both B and C'],
            correct: 3,
          },
        ]),
        duration: 8,
      },
    ],
  },
  {
    id: '3',
    title: 'TypeScript Essentials',
    description: 'Learn TypeScript from scratch and write type-safe JavaScript applications.',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
    category: 'Programming',
    instructor: 'Emma Wilson',
    rating: 4.7,
    students: 3890,
    lessons: [
      {
        id: 'l10',
        title: 'Why TypeScript?',
        type: 'text',
        content: 'TypeScript adds static typing to JavaScript, catching errors at compile-time rather than runtime. It improves code reliability and developer experience.',
        duration: 10,
      },
      {
        id: 'l11',
        title: 'Basic Types',
        type: 'video',
        content: 'https://www.youtube.com/embed/dQw4w9wgxcQ',
        duration: 16,
      },
      {
        id: 'l12',
        title: 'Interfaces & Types',
        type: 'text',
        content: 'Interfaces define the structure of an object. Types are similar but more flexible. Both are useful for type checking.',
        duration: 14,
      },
      {
        id: 'l13',
        title: 'TypeScript Quiz',
        type: 'quiz',
        content: JSON.stringify([
          {
            question: 'What is TypeScript?',
            options: ['A superset of JavaScript', 'A compiled language', 'A replacement for JavaScript', 'A testing framework'],
            correct: 0,
          },
        ]),
        duration: 7,
      },
    ],
  },
  {
    id: '4',
    title: 'Web Design with Tailwind CSS',
    description: 'Create beautiful, responsive websites using Tailwind CSS utility-first framework.',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop',
    category: 'Design',
    instructor: 'Alex Martinez',
    rating: 4.6,
    students: 6200,
    lessons: [
      {
        id: 'l14',
        title: 'Utility-First CSS',
        type: 'text',
        content: 'Tailwind CSS is a utility-first CSS framework. Instead of writing custom CSS, you use pre-defined utility classes.',
        duration: 12,
      },
      {
        id: 'l15',
        title: 'Responsive Design',
        type: 'video',
        content: 'https://www.youtube.com/embed/dQw4w9wgxcQ',
        duration: 17,
      },
      {
        id: 'l16',
        title: 'Tailwind Quiz',
        type: 'quiz',
        content: JSON.stringify([
          {
            question: 'What is Tailwind CSS?',
            options: ['A CSS preprocessor', 'A utility-first CSS framework', 'A design system', 'Both B and C'],
            correct: 3,
          },
        ]),
        duration: 6,
      },
    ],
  },
  {
    id: '5',
    title: 'Next.js Full Stack Development',
    description: 'Build full-stack applications with Next.js, covering both frontend and backend.',
    thumbnail: 'https://images.unsplash.com/photo-1627873649417-7fd4fc6b16d4?w=500&h=300&fit=crop',
    category: 'Programming',
    instructor: 'Mike Johnson',
    rating: 4.9,
    students: 4150,
    lessons: [
      {
        id: 'l17',
        title: 'Next.js Basics',
        type: 'text',
        content: 'Next.js is a React framework for production. It provides file-based routing, SSR, static generation, and more.',
        duration: 13,
      },
      {
        id: 'l18',
        title: 'API Routes',
        type: 'video',
        content: 'https://www.youtube.com/embed/dQw4w9wgxcQ',
        duration: 14,
      },
      {
        id: 'l19',
        title: 'Next.js Quiz',
        type: 'quiz',
        content: JSON.stringify([
          {
            question: 'What is Next.js?',
            options: ['A React framework', 'A Node.js framework', 'A database', 'A design tool'],
            correct: 0,
          },
        ]),
        duration: 5,
      },
    ],
  },
];

export function getCourseById(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}

export function getCoursesByCategory(category: string): Course[] {
  return courses.filter((course) => course.category === category);
}

export function getCategories(): string[] {
  return [...new Set(courses.map((course) => course.category))];
}
