import { ref, set, push } from 'firebase/database';
import { database } from './firebase';
import { Session } from './types';

const sessionsData: Omit<Session, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: 'Microeconomics - Supply & Demand',
    description: 'Deep dive into supply and demand analysis with real-world applications',
    tutor: 'Dr. Sarah Johnson',
    type: 'Live Tutoring',
    date: new Date().toISOString().split('T')[0], // Today
    startTime: '14:00',
    endTime: '15:00',
    duration: 60,
    maxParticipants: 15,
    participants: [],
    location: 'Virtual - Zoom',
    meetingLink: 'https://zoom.us/j/example1',
    status: 'upcoming',
    createdBy: 'admin'
  },
  {
    title: 'Macro Study Group - Fiscal Policy',
    description: 'Group discussion on fiscal policy tools and their economic impacts',
    tutor: 'Study Group',
    type: 'Group Study',
    date: new Date().toISOString().split('T')[0], // Today
    startTime: '17:00',
    endTime: '18:30',
    duration: 90,
    maxParticipants: 20,
    participants: [],
    location: 'Virtual - Google Meet',
    meetingLink: 'https://meet.google.com/example2',
    status: 'upcoming',
    createdBy: 'admin'
  },
  {
    title: 'Econometrics Office Hours',
    description: 'Get help with econometrics problems and statistical analysis',
    tutor: 'Prof. Michael Chen',
    type: 'Office Hours',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow
    startTime: '10:00',
    endTime: '11:00',
    duration: 60,
    maxParticipants: 10,
    participants: [],
    location: 'Virtual - Teams',
    meetingLink: 'https://teams.microsoft.com/example3',
    status: 'upcoming',
    createdBy: 'admin'
  },
  {
    title: 'International Trade Discussion',
    description: 'Exploring comparative advantage and trade theories',
    tutor: 'Dr. Emily Roberts',
    type: 'Live Tutoring',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow
    startTime: '15:00',
    endTime: '16:00',
    duration: 60,
    maxParticipants: 12,
    participants: [],
    location: 'Virtual - Zoom',
    meetingLink: 'https://zoom.us/j/example4',
    status: 'upcoming',
    createdBy: 'admin'
  },
  {
    title: 'Game Theory Workshop',
    description: 'Interactive workshop on strategic decision-making and Nash equilibrium',
    tutor: 'Study Group',
    type: 'Workshop',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days from now
    startTime: '13:00',
    endTime: '15:00',
    duration: 120,
    maxParticipants: 25,
    participants: [],
    location: 'Virtual - Zoom',
    meetingLink: 'https://zoom.us/j/example5',
    status: 'upcoming',
    createdBy: 'admin'
  },
  {
    title: 'Macro Exam Prep Session',
    description: 'Comprehensive review of macroeconomic concepts for upcoming exams',
    tutor: 'Dr. Sarah Johnson',
    type: 'Live Tutoring',
    date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 6 days from now
    startTime: '16:00',
    endTime: '17:30',
    duration: 90,
    maxParticipants: 20,
    participants: [],
    location: 'Virtual - Zoom',
    meetingLink: 'https://zoom.us/j/example6',
    status: 'upcoming',
    createdBy: 'admin'
  }
];

export const seedSessions = async (): Promise<void> => {
  try {
    console.log('Seeding sessions...');

    for (const session of sessionsData) {
      const sessionsRef = ref(database, 'sessions');
      const newSessionRef = push(sessionsRef);
      const timestamp = Date.now();

      await set(newSessionRef, {
        ...session,
        createdAt: timestamp,
        updatedAt: timestamp
      });

      console.log(`Seeded session: ${session.title}`);
    }

    console.log('All sessions seeded successfully!');
  } catch (error) {
    console.error('Error seeding sessions:', error);
    throw new Error('Failed to seed sessions');
  }
};