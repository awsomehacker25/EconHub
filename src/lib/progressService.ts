import { ref, get, set, update } from 'firebase/database';
import { database } from './firebase';
import { UserCourseProgress } from './types';

// User Progress CRUD operations

export const getUserProgress = async (userId: string): Promise<UserCourseProgress> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}`);
    const snapshot = await get(progressRef);
    
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return {};
  } catch (error) {
    console.error('Error fetching user progress:', error);
    throw error;
  }
};

export const getCourseProgress = async (userId: string, courseId: string) => {
  try {
    const progressRef = ref(database, `userProgress/${userId}/${courseId}`);
    const snapshot = await get(progressRef);
    
    if (snapshot.exists()) {
      return snapshot.val();
    }
    return null;
  } catch (error) {
    console.error('Error fetching course progress:', error);
    throw error;
  }
};

export const startCourse = async (userId: string, courseId: string): Promise<void> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}/${courseId}`);
    const existing = await get(progressRef);
    
    if (!existing.exists()) {
      await set(progressRef, {
        completedLessons: [],
        currentLesson: null,
        progress: 0,
        lastAccessed: Date.now(),
        startedAt: Date.now()
      });
    } else {
      await update(progressRef, {
        lastAccessed: Date.now()
      });
    }
  } catch (error) {
    console.error('Error starting course:', error);
    throw error;
  }
};

export const completeLesson = async (
  userId: string,
  courseId: string,
  lessonId: string,
  totalLessons: number
): Promise<void> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}/${courseId}`);
    const snapshot = await get(progressRef);
    
    let completedLessons: string[] = [];
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      completedLessons = data.completedLessons || [];
    }
    
    // Add lesson if not already completed
    if (!completedLessons.includes(lessonId)) {
      completedLessons.push(lessonId);
    }
    
    const progress = Math.round((completedLessons.length / totalLessons) * 100);
    
    await update(progressRef, {
      completedLessons,
      progress,
      lastAccessed: Date.now()
    });
  } catch (error) {
    console.error('Error completing lesson:', error);
    throw error;
  }
};

export const updateCurrentLesson = async (
  userId: string,
  courseId: string,
  lessonId: string
): Promise<void> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}/${courseId}`);
    await update(progressRef, {
      currentLesson: lessonId,
      lastAccessed: Date.now()
    });
  } catch (error) {
    console.error('Error updating current lesson:', error);
    throw error;
  }
};

export const resetCourseProgress = async (userId: string, courseId: string): Promise<void> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}/${courseId}`);
    await update(progressRef, {
      completedLessons: [],
      currentLesson: null,
      progress: 0,
      lastAccessed: Date.now()
    });
  } catch (error) {
    console.error('Error resetting course progress:', error);
    throw error;
  }
};

export const getOverallProgress = async (userId: string): Promise<{ 
  totalCourses: number;
  coursesInProgress: number;
  coursesCompleted: number;
  averageProgress: number;
}> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}`);
    const snapshot = await get(progressRef);
    
    if (!snapshot.exists()) {
      return {
        totalCourses: 0,
        coursesInProgress: 0,
        coursesCompleted: 0,
        averageProgress: 0
      };
    }
    
    const progressData = snapshot.val();
    const courses = Object.values(progressData) as any[];
    
    const coursesInProgress = courses.filter(c => c.progress > 0 && c.progress < 100).length;
    const coursesCompleted = courses.filter(c => c.progress === 100).length;
    const totalProgress = courses.reduce((sum, c) => sum + (c.progress || 0), 0);
    const averageProgress = courses.length > 0 ? Math.round(totalProgress / courses.length) : 0;
    
    return {
      totalCourses: courses.length,
      coursesInProgress,
      coursesCompleted,
      averageProgress
    };
  } catch (error) {
    console.error('Error fetching overall progress:', error);
    throw error;
  }
};
