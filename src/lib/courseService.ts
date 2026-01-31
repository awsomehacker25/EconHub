import { ref, get, set, update, push, remove } from 'firebase/database';
import { database } from './firebase';
import { Course, Lesson } from './types';

// Courses CRUD operations

export const getAllCourses = async (): Promise<Course[]> => {
  try {
    const coursesRef = ref(database, 'courses');
    const snapshot = await get(coursesRef);
    
    if (snapshot.exists()) {
      const coursesData = snapshot.val();
      return Object.keys(coursesData).map(key => ({
        id: key,
        ...coursesData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};

export const getCourseById = async (courseId: string): Promise<Course | null> => {
  try {
    const courseRef = ref(database, `courses/${courseId}`);
    const snapshot = await get(courseRef);
    
    if (snapshot.exists()) {
      return {
        id: courseId,
        ...snapshot.val()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw error;
  }
};

export const createCourse = async (course: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const coursesRef = ref(database, 'courses');
    const newCourseRef = push(coursesRef);
    const timestamp = Date.now();
    
    await set(newCourseRef, {
      ...course,
      createdAt: timestamp,
      updatedAt: timestamp
    });
    
    return newCourseRef.key!;
  } catch (error) {
    console.error('Error creating course:', error);
    throw error;
  }
};

export const updateCourse = async (courseId: string, updates: Partial<Course>): Promise<void> => {
  try {
    const courseRef = ref(database, `courses/${courseId}`);
    await update(courseRef, {
      ...updates,
      updatedAt: Date.now()
    });
  } catch (error) {
    console.error('Error updating course:', error);
    throw error;
  }
};

export const deleteCourse = async (courseId: string): Promise<void> => {
  try {
    const courseRef = ref(database, `courses/${courseId}`);
    await remove(courseRef);
  } catch (error) {
    console.error('Error deleting course:', error);
    throw error;
  }
};

export const getCoursesByCategory = async (category: string): Promise<Course[]> => {
  try {
    const courses = await getAllCourses();
    return courses.filter(course => course.category === category);
  } catch (error) {
    console.error('Error fetching courses by category:', error);
    throw error;
  }
};

export const getEnrolledUsersCount = async (courseId: string): Promise<number> => {
  try {
    const userProgressRef = ref(database, 'userProgress');
    const snapshot = await get(userProgressRef);
    
    if (!snapshot.exists()) {
      return 0;
    }
    
    const allUserProgress = snapshot.val();
    let count = 0;
    
    // Count users who have started this course
    for (const userId in allUserProgress) {
      if (allUserProgress[userId][courseId]) {
        count++;
      }
    }
    
    return count;
  } catch (error) {
    console.error('Error fetching enrolled users count:', error);
    return 0;
  }
};

export const submitCourseRating = async (
  courseId: string,
  userId: string,
  rating: number
): Promise<void> => {
  try {
    // Get current course data
    const course = await getCourseById(courseId);
    if (!course) {
      throw new Error('Course not found');
    }

    // Check if user has already rated this course
    const userRatingRef = ref(database, `courseRatings/${courseId}/${userId}`);
    const userRatingSnapshot = await get(userRatingRef);
    
    const isNewRating = !userRatingSnapshot.exists();
    const oldRating = userRatingSnapshot.exists() ? userRatingSnapshot.val().rating : 0;

    // Update user's rating
    await set(userRatingRef, {
      rating,
      submittedAt: Date.now()
    });

    // Update course rating
    const currentRating = course.rating || 0;
    const currentRatingCount = course.ratingCount || 0;
    
    let newRating: number;
    let newRatingCount: number;

    if (isNewRating) {
      // New rating
      newRating = ((currentRating * currentRatingCount) + rating) / (currentRatingCount + 1);
      newRatingCount = currentRatingCount + 1;
    } else {
      // Update existing rating
      newRating = ((currentRating * currentRatingCount) - oldRating + rating) / currentRatingCount;
      newRatingCount = currentRatingCount;
    }

    await updateCourse(courseId, {
      rating: Math.round(newRating * 10) / 10, // Round to 1 decimal place
      ratingCount: newRatingCount
    });
  } catch (error) {
    console.error('Error submitting course rating:', error);
    throw error;
  }
};

export const getUserCourseRating = async (courseId: string, userId: string): Promise<number | null> => {
  try {
    const userRatingRef = ref(database, `courseRatings/${courseId}/${userId}`);
    const snapshot = await get(userRatingRef);
    
    if (snapshot.exists()) {
      return snapshot.val().rating;
    }
    return null;
  } catch (error) {
    console.error('Error fetching user course rating:', error);
    throw error;
  }
};

export const getAllCoursesWithRealStats = async (): Promise<Course[]> => {
  try {
    const courses = await getAllCourses();
    
    // Get real enrollment counts for each course
    const coursesWithRealStats = await Promise.all(
      courses.map(async (course) => {
        const realEnrolled = await getEnrolledUsersCount(course.id);
        return {
          ...course,
          enrolled: realEnrolled
        };
      })
    );
    
    return coursesWithRealStats;
  } catch (error) {
    console.error('Error fetching courses with real stats:', error);
    throw error;
  }
};
