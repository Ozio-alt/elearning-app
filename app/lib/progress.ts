export type UserProgress = {
  userId: string;
  courseId: string;
  completedLessons: string[];
  lastLesson: string;
  quizScores: Record<string, number>;
  completedAt?: Date;
};

const STORAGE_KEY = 'elearning_user_progress';
const USER_KEY = 'elearning_user_id';

export function getUserId(): string {
  if (typeof window === 'undefined') return '';

  let userId = localStorage.getItem(USER_KEY);
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem(USER_KEY, userId);
  }
  return userId;
}

export function getProgress(userId: string, courseId: string): UserProgress {
  if (typeof window === 'undefined') {
    return {
      userId,
      courseId,
      completedLessons: [],
      lastLesson: '',
      quizScores: {},
    };
  }

  const allProgress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const progress = allProgress.find(
    (p: UserProgress) => p.userId === userId && p.courseId === courseId
  );

  return (
    progress || {
      userId,
      courseId,
      completedLessons: [],
      lastLesson: '',
      quizScores: {},
    }
  );
}

export function updateProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;

  const allProgress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const index = allProgress.findIndex(
    (p: UserProgress) => p.userId === progress.userId && p.courseId === progress.courseId
  );

  if (index >= 0) {
    allProgress[index] = progress;
  } else {
    allProgress.push(progress);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
}

export function completeLesson(userId: string, courseId: string, lessonId: string): void {
  const progress = getProgress(userId, courseId);
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  progress.lastLesson = lessonId;
  updateProgress(progress);
}

export function saveQuizScore(
  userId: string,
  courseId: string,
  lessonId: string,
  score: number
): void {
  const progress = getProgress(userId, courseId);
  progress.quizScores[lessonId] = score;
  updateProgress(progress);
}

export function getProgressPercentage(
  userId: string,
  courseId: string,
  totalLessons: number
): number {
  const progress = getProgress(userId, courseId);
  return Math.round((progress.completedLessons.length / totalLessons) * 100);
}

export function getAllUserProgress(userId: string): UserProgress[] {
  if (typeof window === 'undefined') return [];

  const allProgress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  return allProgress.filter((p: UserProgress) => p.userId === userId);
}
