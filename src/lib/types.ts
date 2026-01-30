// Database types for courses and user progress

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  videoUrl?: string;
  content: string;
  order: number;
  completed?: boolean;
  quiz?: Quiz;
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
  rating?: number; // Average rating (0-5)
  ratingCount?: number; // Number of ratings
}

export interface UserProgress {
  userId: string;
  courseId: string;
  completedLessons: string[]; // array of lesson IDs
  currentLesson: string | null;
  progress: number; // 0-100
  lastAccessed: number;
  startedAt: number;
  quizScores?: { [lessonId: string]: number }; // quiz scores by lesson ID (0-100)
}

export interface UserCourseProgress {
  [courseId: string]: {
    completedLessons: string[];
    currentLesson: string | null;
    progress: number;
    lastAccessed: number;
    startedAt: number;
    quizScores?: { [lessonId: string]: number };
  };
}

export interface Activity {
  id: string;
  userId: string;
  type: 'quiz_completed' | 'lesson_completed' | 'course_completed' | 'course_started' | 'discussion_created' | 'comment_created' | 'discussion_liked' | 'comment_liked' | 'resource_downloaded' | 'session_joined' | 'session_created' | 'resource_viewed' | 'profile_updated';
  courseId?: string;
  courseTitle?: string;
  lessonId?: string;
  lessonTitle?: string;
  discussionId?: string;
  discussionTitle?: string;
  commentId?: string;
  resourceId?: string;
  resourceTitle?: string;
  sessionId?: string;
  sessionTitle?: string;
  score?: number; // for quiz scores
  timestamp: number;
  seen?: boolean; // whether the user has seen this activity
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'PDF' | 'Video' | 'Mock Exam' | 'Study Guide' | 'Interactive' | 'Other';
  category: string;
  url: string; // URL to the resource file
  thumbnailUrl?: string;
  author: string;
  downloads: number;
  rating: number; // average rating (0-5)
  ratingCount: number;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface Session {
  id: string;
  title: string;
  description?: string;
  tutor: string;
  type: 'Live Tutoring' | 'Group Study' | 'Office Hours' | 'Workshop';
  date: string; // ISO date string
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  duration: number; // in minutes
  maxParticipants: number;
  participants: string[]; // array of user IDs
  location: string; // e.g., "Virtual - Zoom", "In-person", etc.
  meetingLink?: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdBy: string; // admin user ID
  createdAt: number;
  updatedAt: number;
}

export interface UserSessionAttendance {
  userId: string;
  sessionId: string;
  attended: boolean;
  joinedAt?: number;
  leftAt?: number;
  duration?: number; // actual time attended in minutes
}

export interface SessionRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  type: 'Live Tutoring' | 'Group Study' | 'Office Hours' | 'Workshop';
  subject: string;
  topic: string;
  preferredDate: string; // ISO date string
  preferredTime: string; // HH:MM format
  duration: number; // in minutes
  additionalNotes?: string;
  status: 'pending' | 'approved' | 'rejected' | 'scheduled';
  createdAt: number;
  updatedAt: number;
}

// Community types
export interface Discussion {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  category: string;
  tags?: string[];
  likes: number;
  likedBy: string[]; // array of user IDs who liked
  commentCount: number;
  createdAt: number;
  updatedAt: number;
  contentUpdatedAt?: number; // tracks when content/title/category was last edited
  isHot?: boolean;
  score?: number; // for sorting algorithms
}

export interface Comment {
  id: string;
  discussionId: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  likes: number;
  likedBy: string[]; // array of user IDs who liked
  parentId?: string; // for nested comments
  createdAt: number;
  updatedAt: number;
  contentUpdatedAt?: number; // tracks when content was last edited
}

export interface UserStats {
  userId: string;
  userName: string;
  avatar?: string;
  posts: number;
  comments: number;
  likesReceived: number;
  rank: string;
  score: number; // calculated score for ranking
}
