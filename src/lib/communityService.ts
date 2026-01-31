import { ref, get, set, update, push, remove, query, orderByChild, limitToLast, onValue } from 'firebase/database';
import { database } from './firebase';
import { Discussion, Comment, UserStats } from './types';
import { logActivity } from './progressService';

// Discussions CRUD operations

export const getAllDiscussions = async (sortBy: 'new' | 'top' | 'hot' | 'rising' = 'new'): Promise<Discussion[]> => {
  try {
    const discussionsRef = ref(database, 'discussions');
    const snapshot = await get(discussionsRef);

    if (snapshot.exists()) {
      const discussionsData = snapshot.val();
      let discussions = Object.keys(discussionsData).map(key => ({
        id: key,
        ...discussionsData[key]
      }));

      // Calculate scores and sort
      const now = Date.now();
      discussions = discussions.map(discussion => {
        const ageInHours = (now - discussion.createdAt) / (1000 * 60 * 60);
        const score = calculateDiscussionScore(discussion, ageInHours);
        return { ...discussion, score };
      });

      switch (sortBy) {
        case 'new':
          return discussions.sort((a, b) => b.createdAt - a.createdAt);
        case 'top':
          return discussions.sort((a, b) => b.likes - a.likes);
        case 'hot':
          return discussions.sort((a, b) => (b.score || 0) - (a.score || 0));
        case 'rising':
          // Rising: high likes in short time
          return discussions
            .filter(d => (now - d.createdAt) < 24 * 60 * 60 * 1000) // last 24 hours
            .sort((a, b) => b.likes - a.likes);
        default:
          return discussions;
      }
    }
    return [];
  } catch (error) {
    console.error('Error fetching discussions:', error);
    throw error;
  }
};

export const getDiscussionById = async (discussionId: string): Promise<Discussion | null> => {
  try {
    const discussionRef = ref(database, `discussions/${discussionId}`);
    const snapshot = await get(discussionRef);

    if (snapshot.exists()) {
      return {
        id: discussionId,
        ...snapshot.val()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching discussion:', error);
    throw error;
  }
};

export const createDiscussion = async (discussion: Omit<Discussion, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'likedBy' | 'commentCount'>): Promise<string> => {
  try {
    const discussionsRef = ref(database, 'discussions');
    const newDiscussionRef = push(discussionsRef);
    const timestamp = Date.now();

    const discussionData = {
      ...discussion,
      likes: 0,
      likedBy: [],
      commentCount: 0,
      createdAt: timestamp,
      updatedAt: timestamp,
      contentUpdatedAt: timestamp
    };

    // Remove undefined values
    (Object.keys(discussionData) as (keyof typeof discussionData)[]).forEach(key => {
      if (discussionData[key] === undefined) {
        delete discussionData[key];
      }
    });

    await set(newDiscussionRef, discussionData);

    // Log activity
    await logActivity({
      userId: discussion.authorId,
      type: 'discussion_created',
      discussionId: newDiscussionRef.key!,
      discussionTitle: discussion.title
    });

    return newDiscussionRef.key!;
  } catch (error) {
    console.error('Error creating discussion:', error);
    throw error;
  }
};

export const updateDiscussion = async (discussionId: string, updates: Partial<Discussion>): Promise<void> => {
  try {
    const discussionRef = ref(database, `discussions/${discussionId}`);
    const updateData: any = {
      ...updates,
      updatedAt: Date.now()
    };

    // Only update contentUpdatedAt if title, content, or category is being changed
    if (updates.title !== undefined || updates.content !== undefined || updates.category !== undefined) {
      updateData.contentUpdatedAt = Date.now();
    }

    await update(discussionRef, updateData);
  } catch (error) {
    console.error('Error updating discussion:', error);
    throw error;
  }
};

export const likeDiscussion = async (discussionId: string, userId: string): Promise<void> => {
  try {
    const discussionRef = ref(database, `discussions/${discussionId}`);
    const snapshot = await get(discussionRef);

    if (snapshot.exists()) {
      const discussion = snapshot.val();
      const likedBy = discussion.likedBy || [];
      const isLiked = likedBy.includes(userId);

      if (isLiked) {
        // Unlike
        const newLikedBy = likedBy.filter((id: string) => id !== userId);
        await update(discussionRef, {
          likedBy: newLikedBy,
          likes: newLikedBy.length
        });
      } else {
        // Like
        const newLikedBy = [...likedBy, userId];
        await update(discussionRef, {
          likedBy: newLikedBy,
          likes: newLikedBy.length
        });

        // Log activity
        await logActivity({
          userId,
          type: 'discussion_liked',
          discussionId,
          discussionTitle: discussion.title
        });
      }
    }
  } catch (error) {
    console.error('Error liking discussion:', error);
    throw error;
  }
};

export const deleteDiscussion = async (discussionId: string): Promise<void> => {
  try {
    const discussionRef = ref(database, `discussions/${discussionId}`);
    await remove(discussionRef);

    // Also delete all comments for this discussion
    const commentsRef = ref(database, 'comments');
    const commentsSnapshot = await get(commentsRef);
    if (commentsSnapshot.exists()) {
      const commentsData = commentsSnapshot.val();
      const updates: { [key: string]: null } = {};
      Object.keys(commentsData).forEach(key => {
        if (commentsData[key].discussionId === discussionId) {
          updates[key] = null;
        }
      });
      if (Object.keys(updates).length > 0) {
        await update(commentsRef, updates);
      }
    }
  } catch (error) {
    console.error('Error deleting discussion:', error);
    throw error;
  }
};

// Comments CRUD operations

export const getCommentsByDiscussionId = async (discussionId: string): Promise<Comment[]> => {
  try {
    const commentsRef = ref(database, 'comments');
    const snapshot = await get(commentsRef);

    if (snapshot.exists()) {
      const commentsData = snapshot.val();
      const comments = Object.keys(commentsData)
        .map(key => ({
          id: key,
          ...commentsData[key]
        }))
        .filter(comment => comment.discussionId === discussionId)
        .sort((a, b) => a.createdAt - b.createdAt); // oldest first for threading

      return comments;
    }
    return [];
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
};

export const createComment = async (comment: Omit<Comment, 'id' | 'createdAt' | 'updatedAt' | 'likes' | 'likedBy'>): Promise<string> => {
  try {
    const commentsRef = ref(database, 'comments');
    const newCommentRef = push(commentsRef);
    const timestamp = Date.now();

    const commentData = {
      ...comment,
      likes: 0,
      likedBy: [],
      createdAt: timestamp,
      updatedAt: timestamp,
      contentUpdatedAt: timestamp
    };

    // Remove undefined values
    (Object.keys(commentData) as (keyof typeof commentData)[]).forEach(key => {
      if (commentData[key] === undefined) {
        delete commentData[key];
      }
    });
    await set(newCommentRef, commentData);

    // Update discussion comment count
    const discussionRef = ref(database, `discussions/${comment.discussionId}`);
    const discussionSnapshot = await get(discussionRef);
    if (discussionSnapshot.exists()) {
      const discussion = discussionSnapshot.val();
      await update(discussionRef, {
        commentCount: (discussion.commentCount || 0) + 1
      });

      // Log activity
      await logActivity({
        userId: comment.authorId,
        type: 'comment_created',
        discussionId: comment.discussionId,
        discussionTitle: discussion.title,
        commentId: newCommentRef.key!
      });
    }

    return newCommentRef.key!;
  } catch (error) {
    console.error('Error creating comment:', error);
    throw error;
  }
};

export const likeComment = async (commentId: string, userId: string): Promise<void> => {
  try {
    const commentRef = ref(database, `comments/${commentId}`);
    const snapshot = await get(commentRef);

    if (snapshot.exists()) {
      const comment = snapshot.val();
      const likedBy = comment.likedBy || [];
      const isLiked = likedBy.includes(userId);

      if (isLiked) {
        // Unlike
        const newLikedBy = likedBy.filter((id: string) => id !== userId);
        await update(commentRef, {
          likedBy: newLikedBy,
          likes: newLikedBy.length
        });
      } else {
        // Like
        const newLikedBy = [...likedBy, userId];
        await update(commentRef, {
          likedBy: newLikedBy,
          likes: newLikedBy.length
        });

        // Get discussion info for activity logging
        const discussionRef = ref(database, `discussions/${comment.discussionId}`);
        const discussionSnapshot = await get(discussionRef);
        if (discussionSnapshot.exists()) {
          const discussion = discussionSnapshot.val();
          await logActivity({
            userId,
            type: 'comment_liked',
            discussionId: comment.discussionId,
            discussionTitle: discussion.title,
            commentId
          });
        }
      }
    }
  } catch (error) {
    console.error('Error liking comment:', error);
    throw error;
  }
};

export const updateComment = async (commentId: string, updates: Partial<Comment>): Promise<void> => {
  try {
    const commentRef = ref(database, `comments/${commentId}`);
    const updateData: any = {
      ...updates,
      updatedAt: Date.now()
    };

    // Only update contentUpdatedAt if content is being changed
    if (updates.content !== undefined) {
      updateData.contentUpdatedAt = Date.now();
    }

    await update(commentRef, updateData);
  } catch (error) {
    console.error('Error updating comment:', error);
    throw error;
  }
};

export const deleteComment = async (commentId: string): Promise<void> => {
  try {
    const commentRef = ref(database, `comments/${commentId}`);
    const snapshot = await get(commentRef);

    if (snapshot.exists()) {
      const comment = snapshot.val();

      // Update discussion comment count
      const discussionRef = ref(database, `discussions/${comment.discussionId}`);
      const discussionSnapshot = await get(discussionRef);
      if (discussionSnapshot.exists()) {
        const discussion = discussionSnapshot.val();
        await update(discussionRef, {
          commentCount: Math.max(0, (discussion.commentCount || 0) - 1)
        });
      }

      await remove(commentRef);
    }
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw error;
  }
};

// User stats and rankings

export const getTopContributors = async (limit: number = 10): Promise<UserStats[]> => {
  try {
    // Get all discussions and comments to calculate stats
    const [discussions, comments] = await Promise.all([
      getAllDiscussions(),
      getAllComments()
    ]);

    const userStats: { [userId: string]: UserStats } = {};

    // Count discussions per user
    discussions.forEach(discussion => {
      if (!userStats[discussion.authorId]) {
        userStats[discussion.authorId] = {
          userId: discussion.authorId,
          userName: discussion.authorName,
          avatar: discussion.authorAvatar,
          posts: 0,
          comments: 0,
          likesReceived: 0,
          rank: '',
          score: 0
        };
      }
      userStats[discussion.authorId].posts++;
      userStats[discussion.authorId].likesReceived += discussion.likes;
    });

    // Count comments per user
    comments.forEach(comment => {
      if (!userStats[comment.authorId]) {
        userStats[comment.authorId] = {
          userId: comment.authorId,
          userName: comment.authorName,
          avatar: comment.authorAvatar,
          posts: 0,
          comments: 0,
          likesReceived: 0,
          rank: '',
          score: 0
        };
      }
      userStats[comment.authorId].comments++;
      userStats[comment.authorId].likesReceived += comment.likes;
    });

    // Calculate scores and assign ranks
    const statsArray = Object.values(userStats).map(stat => ({
      ...stat,
      score: stat.posts * 3 + stat.comments * 1 + stat.likesReceived * 0.5
    }));

    statsArray.sort((a, b) => b.score - a.score);

    // Assign ranks
    statsArray.forEach((stat, index) => {
      if (index === 0) stat.rank = 'Expert';
      else if (index === 1) stat.rank = 'Mentor';
      else if (index === 2) stat.rank = 'Helper';
      else if (index < 5) stat.rank = 'Contributor';
      else stat.rank = 'Rising Star';
    });

    return statsArray.slice(0, limit);
  } catch (error) {
    console.error('Error fetching top contributors:', error);
    throw error;
  }
};

export const getAllComments = async (): Promise<Comment[]> => {
  try {
    const commentsRef = ref(database, 'comments');
    const snapshot = await get(commentsRef);

    if (snapshot.exists()) {
      const commentsData = snapshot.val();
      return Object.keys(commentsData).map(key => ({
        id: key,
        ...commentsData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
};

// Helper function to calculate discussion score for hot sorting
export function calculateDiscussionScore(discussion: Discussion, ageInHours: number): number {
  // Reddit-like hot score algorithm
  const score = discussion.likes;
  const order = Math.log10(Math.max(score, 1));
  const sign = score > 0 ? 1 : score < 0 ? -1 : 0;
  return sign * order - ageInHours / 45000; // 45000 is a decay factor
}

// Real-time listeners
export const subscribeToDiscussions = (sortBy: 'new' | 'top' | 'hot' | 'rising' = 'new', callback: (discussions: Discussion[]) => void) => {
  const discussionsRef = ref(database, 'discussions');
  return onValue(discussionsRef, (snapshot) => {
    if (snapshot.exists()) {
      const discussionsData = snapshot.val();
      let discussions = Object.keys(discussionsData).map(key => ({
        id: key,
        ...discussionsData[key]
      }));

      // Calculate scores and sort
      const now = Date.now();
      discussions = discussions.map(discussion => {
        const ageInHours = (now - discussion.createdAt) / (1000 * 60 * 60);
        const score = calculateDiscussionScore(discussion, ageInHours);
        return { ...discussion, score };
      });

      switch (sortBy) {
        case 'new':
          discussions = discussions.sort((a, b) => b.createdAt - a.createdAt);
          break;
        case 'top':
          discussions = discussions.sort((a, b) => b.likes - a.likes);
          break;
        case 'hot':
          discussions = discussions.sort((a, b) => (b.score || 0) - (a.score || 0));
          break;
        case 'rising':
          // Rising: high likes in short time
          discussions = discussions
            .filter(d => (now - d.createdAt) < 24 * 60 * 60 * 1000) // last 24 hours
            .sort((a, b) => b.likes - a.likes);
          break;
      }

      callback(discussions);
    } else {
      callback([]);
    }
  });
};

export const subscribeToComments = (discussionId: string, callback: (comments: Comment[]) => void) => {
  const commentsRef = ref(database, 'comments');
  return onValue(commentsRef, (snapshot) => {
    if (snapshot.exists()) {
      const commentsData = snapshot.val();
      const comments = Object.keys(commentsData)
        .map(key => ({
          id: key,
          ...commentsData[key]
        }))
        .filter(comment => comment.discussionId === discussionId)
        .sort((a, b) => a.createdAt - b.createdAt);
      callback(comments);
    } else {
      callback([]);
    }
  });
};

export const subscribeToAllComments = (callback: (comments: Comment[]) => void) => {
  const commentsRef = ref(database, 'comments');
  return onValue(commentsRef, (snapshot) => {
    if (snapshot.exists()) {
      const commentsData = snapshot.val();
      const comments = Object.keys(commentsData).map(key => ({
        id: key,
        ...commentsData[key]
      }));
      callback(comments);
    } else {
      callback([]);
    }
  });
};