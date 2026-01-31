import { ref, get, set, update, push, onValue } from 'firebase/database';
import { database } from './firebase';
import { UserCourseProgress, Activity } from './types';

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

export const saveQuizScore = async (
  userId: string,
  courseId: string,
  lessonId: string,
  score: number
): Promise<void> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}/${courseId}`);
    const snapshot = await get(progressRef);
    
    let quizScores: { [lessonId: string]: number } = {};
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      quizScores = data.quizScores || {};
    }
    
    // Save the quiz score for this lesson
    quizScores[lessonId] = score;
    
    await update(progressRef, {
      quizScores,
      lastAccessed: Date.now()
    });
  } catch (error) {
    console.error('Error saving quiz score:', error);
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

export const getQuizAverage = async (userId: string): Promise<number> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}`);
    const snapshot = await get(progressRef);
    
    if (!snapshot.exists()) {
      return 0;
    }
    
    const progressData = snapshot.val();
    const allScores: number[] = [];
    
    // Collect all quiz scores from all courses
    Object.values(progressData).forEach((courseProgress: any) => {
      if (courseProgress.quizScores) {
        Object.values(courseProgress.quizScores).forEach((score: any) => {
          allScores.push(score);
        });
      }
    });
    
    if (allScores.length === 0) {
      return 0;
    }
    
    const total = allScores.reduce((sum, score) => sum + score, 0);
    return Math.round(total / allScores.length);
  } catch (error) {
    console.error('Error calculating quiz average:', error);
    return 0;
  }
};

export const getAchievementsCount = async (userId: string): Promise<number> => {
  try {
    const progressRef = ref(database, `userProgress/${userId}`);
    const snapshot = await get(progressRef);
    
    if (!snapshot.exists()) {
      return 0;
    }
    
    const progressData = snapshot.val();
    const courses = Object.values(progressData) as any[];
    
    // Count completed courses as achievements
    const completedCourses = courses.filter(c => c.progress === 100).length;
    
    // // Add bonus achievements for milestones
    // let bonusAchievements = 0;
    // if (completedCourses >= 1) bonusAchievements += 1; // First course completed
    // if (completedCourses >= 3) bonusAchievements += 1; // Three courses completed
    // if (completedCourses >= 5) bonusAchievements += 1; // Five courses completed
    
    return completedCourses;
  } catch (error) {
    console.error('Error calculating achievements:', error);
    return 0;
  }
};

export const logActivity = async (activity: Omit<Activity, 'id' | 'timestamp'>): Promise<void> => {
  try {
    const activitiesRef = ref(database, `activities/${activity.userId}`);
    const newActivityRef = push(activitiesRef);
    
    await set(newActivityRef, {
      ...activity,
      id: newActivityRef.key,
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Error logging activity:', error);
    throw error;
  }
};

export const getRecentActivities = async (userId: string, limit: number = 10): Promise<Activity[]> => {
  try {
    const activitiesRef = ref(database, `activities/${userId}`);
    const snapshot = await get(activitiesRef);
    
    if (!snapshot.exists()) {
      return [];
    }
    
    const activities = Object.values(snapshot.val()) as Activity[];
    
    // Sort by timestamp (most recent first) and limit
    return activities
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
  } catch (error) {
    console.error('Error fetching recent activities:', error);
    return [];
  }
};

export const markActivitiesAsSeen = async (userId: string, activityIds: string[]): Promise<void> => {
  try {
    const updates: { [key: string]: any } = {};
    activityIds.forEach(id => {
      updates[`activities/${userId}/${id}/seen`] = true;
    });
    await update(ref(database), updates);
  } catch (error) {
    console.error('Error marking activities as seen:', error);
  }
};

export const subscribeToActivities = (userId: string, limit: number = 10, callback: (activities: Activity[]) => void) => {
  const activitiesRef = ref(database, `activities/${userId}`);
  return onValue(activitiesRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback([]);
      return;
    }
    
    const activities = Object.values(snapshot.val()) as Activity[];
    
    // Sort by timestamp (most recent first) and limit
    const sortedActivities = activities
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, limit);
    
    callback(sortedActivities);
  });
};
