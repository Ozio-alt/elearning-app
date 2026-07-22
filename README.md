# E-Learning Platform

A modern, fully-featured e-Learning platform built with Next.js 16, React, TypeScript, and Tailwind CSS.

## ✨ Features

✅ **Course Management**
- Browse and search courses with category filtering
- Detailed course pages with instructor information
- Real-time progress tracking
- 5+ sample courses across multiple categories

✅ **Lesson Management**
- Text-based lessons with rich content
- Video lessons with YouTube embeds
- Interactive multiple-choice quizzes
- Automatic progress tracking per lesson

✅ **Progress Tracking**
- Mark lessons as complete
- Visual progress bars showing course completion
- Quiz scoring system
- Persistent storage using localStorage
- Unique user ID generation

✅ **Dashboard**
- View all enrolled courses
- Track overall progress and learning statistics
- Monitor completed lessons
- Total learning hours calculation
- Quick links to continue courses

✅ **Responsive Design**
- Mobile-friendly interface
- Tailwind CSS for modern styling
- Sticky sidebar navigation
- Touch-friendly buttons and interactions

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS 3.3
- **State Management**: React Hooks
- **Storage**: Browser localStorage
- **Database**: None (local storage for MVP)

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

## 🚀 Quick Start

### 1. Create Project Directory
```bash
mkdir elearning-app
cd elearning-app
```

### 2. Initialize Node Project
```bash
npm init -y
```

### 3. Install Dependencies
```bash
npm install next@16.0.0 react@19.0.0 react-dom@19.0.0 typescript @types/node @types/react @types/react-dom tailwindcss postcss autoprefixer
```

### 4. Create Project Structure
```bash
mkdir -p app/components app/courses app/dashboard app/lib public
```

### 5. Copy Configuration Files
- Copy `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`, `next.config.js`, `.gitignore` from this project

### 6. Copy Application Files
- Copy all files from `app/` directory

### 7. Start Development Server
```bash
npm run dev
```

### 8. Open in Browser
Navigate to `http://localhost:3000`

## 📁 Project Structure

```
elearning-app/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx              # Navigation bar
│   │   ├── Footer.tsx              # Footer component
│   │   ├── CourseCard.tsx          # Course display card
│   │   ├── LessonViewer.tsx        # Lesson content viewer
│   │   └── QuizLesson.tsx          # Quiz interface
│   ├── courses/
│   │   ├── page.tsx                # Courses listing page
│   │   └── [id]/
│   │       └── page.tsx            # Course detail page
│   ├── dashboard/
│   │   └── page.tsx                # Learning dashboard
│   ├── lib/
│   │   ├── courses.ts              # Course data & utilities
│   │   └── progress.ts             # Progress tracking utilities
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Home page
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── tailwind.config.ts              # Tailwind CSS config
├── postcss.config.js               # PostCSS config
├── next.config.js                  # Next.js config
├── .gitignore                      # Git ignore rules
└── README.md                       # Documentation
```

## 🎓 How to Use

### Home Page
1. View featured courses and platform statistics
2. Click "Explore Courses" to browse all available courses

### Courses Listing
1. Search for courses by name or description
2. Filter by category (Programming, Design, etc.)
3. Click on a course card to view details

### Course Page
1. View course information and instructor details
2. See overall progress with progress bar
3. View lessons list in the sidebar
4. Click on lessons to access content

### Lesson Types

**Text Lessons**
- Read course content
- Mark as complete when finished

**Video Lessons**
- Watch embedded YouTube videos
- Mark complete after viewing

**Quiz Lessons**
- Answer multiple-choice questions
- Navigate between questions
- Submit and see your score
- Scores saved automatically

### Dashboard
1. View all enrolled courses
2. Track learning statistics
3. See total lessons completed
4. Calculate learning hours
5. Continue learning from any course

## 💾 Data Persistence

The app uses browser localStorage to persist:
- User ID (auto-generated on first visit)
- Completed lessons per course
- Quiz scores
- Progress percentages

Data is stored locally and cleared when browser data is cleared.

## 📊 Sample Courses

1. **Introduction to React** - Learn React fundamentals
2. **JavaScript Advanced Concepts** - Master async/await and closures
3. **TypeScript Essentials** - Write type-safe JavaScript
4. **Web Design with Tailwind CSS** - Create responsive designs
5. **Next.js Full Stack Development** - Build full-stack apps

Each course includes:
- Text lessons
- Video lessons (YouTube embeds)
- Interactive quizzes
- Progress tracking

## 🎯 Features in Detail

### Progress Tracking
- Automatic progress calculation based on completed lessons
- Visual progress bars on course pages and dashboard
- Quiz scores saved and displayed
- User-specific progress (each user gets unique ID)

### Search & Filter
- Real-time course search
- Category-based filtering
- Combined search and filter functionality

### Responsive Design
- Mobile-first approach
- Works on all device sizes
- Touch-friendly interface
- Sticky navigation sidebar

### Quiz System
- Multiple-choice questions
- Question navigation (previous/next)
- Progress indicator
- Score calculation and display
- Automatic score saving

## 🔮 Future Enhancements

- [ ] Backend API (Node.js/Express or Python/FastAPI)
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication system
- [ ] Course completion certificates
- [ ] Discussion forums
- [ ] Course ratings and reviews
- [ ] Instructor dashboard
- [ ] Course creation tools
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Mobile app
- [ ] Course recommendations
- [ ] Learning paths
- [ ] Progress export (PDF)

## 🏗️ Production Build

```bash
npm run build
npm start
```

The app will be optimized and ready for deployment.

## 🌐 Deployment Options

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker + Any cloud provider**

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Improve documentation
- Add more courses
- Enhance UI/UX

## 📞 Support

For issues or questions, please open an issue on GitHub or contact the development team.

## 🎉 Getting Started Checklist

- [ ] Clone/create repository
- [ ] Install dependencies (`npm install`)
- [ ] Start dev server (`npm run dev`)
- [ ] Test home page (http://localhost:3000)
- [ ] Browse courses (/courses)
- [ ] Start a course
- [ ] Complete a lesson
- [ ] Check dashboard (/dashboard)
- [ ] Verify progress saved

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Happy Learning! 🚀**
