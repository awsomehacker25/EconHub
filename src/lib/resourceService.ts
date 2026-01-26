import { ref, get, set, update, push, remove } from 'firebase/database';
import { database } from './firebase';
import { Resource } from './types';

// Resources CRUD operations

export const getAllResources = async (): Promise<Resource[]> => {
  try {
    const resourcesRef = ref(database, 'resources');
    const snapshot = await get(resourcesRef);

    if (snapshot.exists()) {
      const resourcesData = snapshot.val();
      return Object.keys(resourcesData).map(key => ({
        id: key,
        ...resourcesData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching resources:', error);
    throw error;
  }
};

export const getResourceById = async (resourceId: string): Promise<Resource | null> => {
  try {
    const resourceRef = ref(database, `resources/${resourceId}`);
    const snapshot = await get(resourceRef);

    if (snapshot.exists()) {
      return {
        id: resourceId,
        ...snapshot.val()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching resource:', error);
    throw error;
  }
};

export const createResource = async (resource: Omit<Resource, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const resourcesRef = ref(database, 'resources');
    const newResourceRef = push(resourcesRef);
    const timestamp = Date.now();

    await set(newResourceRef, {
      ...resource,
      createdAt: timestamp,
      updatedAt: timestamp
    });

    return newResourceRef.key!;
  } catch (error) {
    console.error('Error creating resource:', error);
    throw error;
  }
};

export const updateResource = async (resourceId: string, updates: Partial<Resource>): Promise<void> => {
  try {
    const resourceRef = ref(database, `resources/${resourceId}`);
    await update(resourceRef, {
      ...updates,
      updatedAt: Date.now()
    });
  } catch (error) {
    console.error('Error updating resource:', error);
    throw error;
  }
};

export const deleteResource = async (resourceId: string): Promise<void> => {
  try {
    const resourceRef = ref(database, `resources/${resourceId}`);
    await remove(resourceRef);
  } catch (error) {
    console.error('Error deleting resource:', error);
    throw error;
  }
};

export const incrementDownloadCount = async (resourceId: string): Promise<void> => {
  try {
    const resource = await getResourceById(resourceId);
    if (resource) {
      await updateResource(resourceId, { downloads: resource.downloads + 1 });
    }
  } catch (error) {
    console.error('Error incrementing download count:', error);
    throw error;
  }
};

export const addRating = async (resourceId: string, newRating: number): Promise<void> => {
  try {
    const resource = await getResourceById(resourceId);
    if (resource) {
      const newRatingCount = resource.ratingCount + 1;
      const newAverageRating = ((resource.rating * resource.ratingCount) + newRating) / newRatingCount;
      await updateResource(resourceId, {
        rating: Math.round(newAverageRating * 10) / 10, // Round to 1 decimal place
        ratingCount: newRatingCount
      });
    }
  } catch (error) {
    console.error('Error adding rating:', error);
    throw error;
  }
};