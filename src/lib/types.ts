// Database types for courses and user progress

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  videoUrl?: string;
  content: string;
  order: number;
  completed?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string; // icon name from lucide-react
  color: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessonCount: number;
  enrolled: number;
  category: string;
  lessons: Lesson[];
  createdAt: number;
  updatedAt: number;
  progress?: number; // User's progress for this course (0-100)
}

export interface UserProgress {
  userId: string;
  courseId: string;
  completedLessons: string[]; // array of lesson IDs
  currentLesson: string | null;
  progress: number; // 0-100
  lastAccessed: number;
  startedAt: number;
}

export interface UserCourseProgress {
  [courseId: string]: {
    completedLessons: string[];
    currentLesson: string | null;
    progress: number;
    lastAccessed: number;
    startedAt: number;
  };
}
