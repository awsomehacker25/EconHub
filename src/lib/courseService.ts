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
