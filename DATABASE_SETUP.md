# Firebase Realtime Database Setup

## Overview
This application uses Firebase Realtime Database to store courses and track user progress.

## Database Structure

```
firebase-realtime-database/
├── courses/
│   ├── {courseId}/
│   │   ├── title: string
│   │   ├── description: string
│   │   ├── icon: string
│   │   ├── color: string
│   │   ├── level: "Beginner" | "Intermediate" | "Advanced"
│   │   ├── duration: string
│   │   ├── lessonCount: number
│   │   ├── enrolled: number
│   │   ├── category: string
│   │   ├── lessons: Lesson[]
│   │   ├── createdAt: number
│   │   └── updatedAt: number
│
└── userProgress/
    └── {userId}/
        └── {courseId}/
            ├── completedLessons: string[]
            ├── currentLesson: string | null
            ├── progress: number (0-100)
            ├── lastAccessed: number
            └── startedAt: number

├── sessions/
│   ├── {sessionId}/
│   │   ├── title: string
│   │   ├── description?: string
│   │   ├── tutor: string
│   │   ├── type: "Live Tutoring" | "Group Study" | "Office Hours" | "Workshop"
│   │   ├── date: string (ISO date)
│   │   ├── startTime: string (HH:MM)
│   │   ├── endTime: string (HH:MM)
│   │   ├── duration: number (minutes)
│   │   ├── maxParticipants: number
│   │   ├── participants: string[] (user IDs)
│   │   ├── location: string
│   │   ├── meetingLink?: string
│   │   ├── status: "upcoming" | "ongoing" | "completed" | "cancelled"
│   │   ├── createdBy: string (admin user ID)
│   │   ├── createdAt: number
│   │   └── updatedAt: number
│
└── sessionAttendance/
    └── {sessionId}/
        └── {userId}/
            ├── attended: boolean
            ├── joinedAt?: number
            ├── leftAt?: number
            └── duration?: number (minutes)
```

## Setup Instructions

### 1. Firebase Console Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (econhub-4dd94)
3. In the left sidebar, click "Realtime Database"
4. Click "Create Database"
5. Choose your location (e.g., us-central1)
6. Start in **test mode** for development (or production mode with rules)

### 2. Security Rules (for development)
In the Firebase Console, go to Realtime Database > Rules and set:

```json
{
  "rules": {
    "courses": {
      ".read": true,
      ".write": "auth != null"
    },
    "userProgress": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    },
    "sessions": {
      ".read": true,
      ".write": "auth != null"
    },
    "sessionAttendance": {
      "$sessionId": {
        "$userId": {
          ".read": "$userId === auth.uid",
          ".write": "$userId === auth.uid"
        }
      }
    }
  }
}
```

For production, use more restrictive rules.

### 3. Seed the Database
After setting up the database in Firebase Console, seed it with initial data:

**Option 1: Using the Admin Page**
1. Navigate to `/admin/seed` in your browser
2. Click the "Seed Database" button
3. Wait for confirmation

**Option 2: Using npm script** (when vite-node is installed)
```bash
npm install -D vite-node
npm run seed
```

## Services

### Course Service (`src/lib/courseService.ts`)
Functions to interact with courses:
- `getAllCourses()` - Fetch all courses
- `getCourseById(courseId)` - Get a specific course
- `createCourse(course)` - Create a new course
- `updateCourse(courseId, updates)` - Update course data
- `deleteCourse(courseId)` - Delete a course
- `getCoursesByCategory(category)` - Filter courses by category

### Progress Service (`src/lib/progressService.ts`)
Functions to track user progress:
- `getUserProgress(userId)` - Get all course progress for a user
- `getCourseProgress(userId, courseId)` - Get progress for a specific course
- `startCourse(userId, courseId)` - Initialize progress tracking
- `completeLesson(userId, courseId, lessonId, totalLessons)` - Mark a lesson as complete
- `updateCurrentLesson(userId, courseId, lessonId)` - Update current lesson
- `resetCourseProgress(userId, courseId)` - Reset progress for a course
- `getOverallProgress(userId)` - Get aggregate stats

## Features

### Course Pages
- **Courses Page** (`/courses`) - Browse all courses with search and filtering
- **Course Detail Page** (`/course/:courseId`) - Interactive lesson viewer with progress tracking

### User Progress
- Automatic progress tracking when users complete lessons
- Progress persists across sessions
- Progress bars show completion percentage
- Completed lessons are marked with checkmarks

### Interactive Features
- Click on any course to view details
- Navigate between lessons
- Mark lessons as complete
- Progress automatically updates
- Course completion celebration

## Environment Variables
Make sure your `.env` file includes:
```
VITE_FIREBASE_DATABASE_URL=https://econhub-4dd94-default-rtdb.firebaseio.com
```

## Usage

### Viewing Courses
Navigate to `/courses` to see all available courses. Click any course to start learning.

### Tracking Progress
- Progress is automatically saved when you complete lessons
- Your progress shows on both the courses list and course detail pages
- Stats on the home page reflect your overall progress

### Adding New Courses
Use the `createCourse()` function from courseService or add data directly in Firebase Console.

## Troubleshooting

### Database Connection Issues
- Verify the `VITE_FIREBASE_DATABASE_URL` in `.env`
- Check Firebase Console to ensure Realtime Database is created
- Verify authentication is working

### Data Not Showing
- Make sure you've seeded the database
- Check browser console for errors
- Verify database rules allow reading

### Progress Not Saving
- Ensure user is authenticated
- Check that database rules allow writing to userProgress
- Verify user ID is correct
