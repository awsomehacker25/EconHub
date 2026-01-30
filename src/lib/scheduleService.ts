import { ref, get, set, update, push, remove, query, orderByChild, startAt, endAt } from 'firebase/database';
import { database } from './firebase';
import { Session, UserSessionAttendance, SessionRequest } from './types';
import { logActivity } from './progressService';

// Sessions CRUD operations

export const getAllSessions = async (): Promise<Session[]> => {
  try {
    const sessionsRef = ref(database, 'sessions');
    const snapshot = await get(sessionsRef);

    if (snapshot.exists()) {
      const sessionsData = snapshot.val();
      return Object.keys(sessionsData).map(key => ({
        id: key,
        participants: [], // Ensure participants is always an array
        ...sessionsData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching sessions:', error);
    throw error;
  }
};

export const getUpcomingSessions = async (): Promise<Session[]> => {
  try {
    const sessionsRef = ref(database, 'sessions');
    const snapshot = await get(sessionsRef);

    if (snapshot.exists()) {
      const sessionsData = snapshot.val();
      const sessions = Object.keys(sessionsData).map(key => ({
        id: key,
        participants: [], // Ensure participants is always an array
        ...sessionsData[key]
      }));

      // Filter for upcoming sessions (today and future)
      const now = new Date();
      const today = now.toISOString().split('T')[0];

      return sessions
        .filter(session => session.date >= today && session.status !== 'completed' && session.status !== 'cancelled')
        .sort((a, b) => {
          if (a.date !== b.date) return a.date.localeCompare(b.date);
          return a.startTime.localeCompare(b.startTime);
        });
    }
    return [];
  } catch (error) {
    console.error('Error fetching upcoming sessions:', error);
    throw error;
  }
};

export const getSessionById = async (sessionId: string): Promise<Session | null> => {
  try {
    const sessionRef = ref(database, `sessions/${sessionId}`);
    const snapshot = await get(sessionRef);

    if (snapshot.exists()) {
      return {
        id: sessionId,
        participants: [], // Ensure participants is always an array
        ...snapshot.val()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching session:', error);
    throw error;
  }
};

export const createSession = async (session: Omit<Session, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const sessionsRef = ref(database, 'sessions');
    const newSessionRef = push(sessionsRef);
    const timestamp = Date.now();

    await set(newSessionRef, {
      ...session,
      createdAt: timestamp,
      updatedAt: timestamp
    });

    return newSessionRef.key!;
  } catch (error) {
    console.error('Error creating session:', error);
    throw error;
  }
};

export const updateSession = async (sessionId: string, updates: Partial<Session>): Promise<void> => {
  try {
    const sessionRef = ref(database, `sessions/${sessionId}`);
    await update(sessionRef, {
      ...updates,
      updatedAt: Date.now()
    });
  } catch (error) {
    console.error('Error updating session:', error);
    throw error;
  }
};

export const deleteSession = async (sessionId: string): Promise<void> => {
  try {
    const sessionRef = ref(database, `sessions/${sessionId}`);
    await remove(sessionRef);
  } catch (error) {
    console.error('Error deleting session:', error);
    throw error;
  }
};

export const joinSession = async (sessionId: string, userId: string): Promise<void> => {
  try {
    const session = await getSessionById(sessionId);
    if (!session) throw new Error('Session not found');

    if (session.participants.length >= session.maxParticipants) {
      throw new Error('Session is full');
    }

    if (session.participants.includes(userId)) {
      throw new Error('Already joined this session');
    }

    const updatedParticipants = [...session.participants, userId];
    await updateSession(sessionId, { participants: updatedParticipants });

    // Record attendance
    const attendanceRef = ref(database, `sessionAttendance/${sessionId}/${userId}`);
    await set(attendanceRef, {
      userId,
      sessionId,
      attended: false,
      joinedAt: null,
      leftAt: null,
      duration: 0
    });

    // Log activity
    await logActivity({
      userId,
      type: 'session_joined',
      sessionId,
      sessionTitle: session.title
    });
  } catch (error) {
    console.error('Error joining session:', error);
    throw error;
  }
};

export const leaveSession = async (sessionId: string, userId: string): Promise<void> => {
  try {
    const session = await getSessionById(sessionId);
    if (!session) throw new Error('Session not found');

    const updatedParticipants = session.participants.filter(id => id !== userId);
    await updateSession(sessionId, { participants: updatedParticipants });

    // Remove attendance record
    const attendanceRef = ref(database, `sessionAttendance/${sessionId}/${userId}`);
    await remove(attendanceRef);
  } catch (error) {
    console.error('Error leaving session:', error);
    throw error;
  }
};

export const getUserSessions = async (userId: string): Promise<Session[]> => {
  try {
    const sessions = await getAllSessions();
    return sessions.filter(session => session.participants.includes(userId));
  } catch (error) {
    console.error('Error fetching user sessions:', error);
    throw error;
  }
};

export const getWeeklySessions = async (startDate: string, endDate: string): Promise<Session[]> => {
  try {
    const sessions = await getAllSessions();
    return sessions.filter(session =>
      session.date >= startDate &&
      session.date <= endDate &&
      session.status !== 'cancelled'
    ).sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.startTime.localeCompare(b.startTime);
    });
  } catch (error) {
    console.error('Error fetching weekly sessions:', error);
    throw error;
  }
};

export const getUserWeeklyStats = async (userId: string, startDate: string, endDate: string) => {
  try {
    const userSessions = await getUserSessions(userId);
    const weeklySessions = userSessions.filter(session =>
      session.date >= startDate && session.date <= endDate
    );

    const attendedSessions = weeklySessions.filter(session => session.status === 'completed');
    const totalHours = weeklySessions.reduce((total, session) => total + (session.duration / 60), 0);

    return {
      sessionsAttended: attendedSessions.length,
      totalSessions: weeklySessions.length,
      totalHours: Math.round(totalHours * 10) / 10 // Round to 1 decimal
    };
  } catch (error) {
    console.error('Error fetching user weekly stats:', error);
    throw error;
  }
};

export const requestSession = async (request: Omit<SessionRequest, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const requestsRef = ref(database, 'sessionRequests');
    const newRequestRef = push(requestsRef);
    const timestamp = Date.now();

    await set(newRequestRef, {
      ...request,
      status: 'pending',
      createdAt: timestamp,
      updatedAt: timestamp
    });

    return newRequestRef.key!;
  } catch (error) {
    console.error('Error requesting session:', error);
    throw error;
  }
};

export const getAllSessionRequests = async (): Promise<SessionRequest[]> => {
  try {
    const requestsRef = ref(database, 'sessionRequests');
    const snapshot = await get(requestsRef);

    if (snapshot.exists()) {
      const requestsData = snapshot.val();
      return Object.keys(requestsData).map(key => ({
        id: key,
        ...requestsData[key]
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching session requests:', error);
    throw error;
  }
};

export const updateSessionRequestStatus = async (requestId: string, status: SessionRequest['status']): Promise<void> => {
  try {
    const requestRef = ref(database, `sessionRequests/${requestId}`);
    await update(requestRef, {
      status,
      updatedAt: Date.now()
    });
  } catch (error) {
    console.error('Error updating session request status:', error);
    throw error;
  }
};