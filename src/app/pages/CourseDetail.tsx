import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { getCourseById } from '../../lib/courseService';
import { getCourseProgress, startCourse, completeLesson, updateCurrentLesson } from '../../lib/progressService';
import { useAuth } from '../../contexts/AuthContext';
import { Course, Lesson } from '../../lib/types';
import {
  ArrowLeft,
  PlayCircle,
  CheckCircle,
  Clock,
  BookOpen,
  ChevronRight,
  Award,
  Lock
} from 'lucide-react';

export default function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const loadCourse = async () => {
      if (!courseId) {
        navigate('/courses');
        return;
      }

      try {
        setLoading(true);
        const courseData = await getCourseById(courseId);
        
        if (!courseData) {
          console.error('Course not found');
          navigate('/courses');
          return;
        }
        
        setCourse(courseData);

        // Load user progress if logged in
        if (currentUser) {
          await startCourse(currentUser.uid, courseId);
          const progressData = await getCourseProgress(currentUser.uid, courseId);
          
          if (progressData) {
            setCompletedLessons(progressData.completedLessons || []);
            setProgress(progressData.progress || 0);
            
            // Set current lesson
            if (progressData.currentLesson) {
              const lesson = courseData.lessons.find(l => l.id === progressData.currentLesson);
              setCurrentLesson(lesson || courseData.lessons[0]);
            } else {
              setCurrentLesson(courseData.lessons[0]);
            }
          } else {
            setCurrentLesson(courseData.lessons[0]);
          }
        } else {
          setCurrentLesson(courseData.lessons[0]);
        }
      } catch (error) {
        console.error('Error loading course:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [courseId, currentUser, navigate]);

  const handleSelectLesson = async (lesson: Lesson) => {
    setCurrentLesson(lesson);
    
    if (currentUser && courseId) {
      await updateCurrentLesson(currentUser.uid, courseId, lesson.id);
    }
  };

  const handleCompleteLesson = async () => {
    if (!currentUser || !courseId || !currentLesson || !course) return;

    try {
      await completeLesson(currentUser.uid, courseId, currentLesson.id, course.lessons.length);
      
      // Update local state
      const newCompletedLessons = [...completedLessons];
      if (!newCompletedLessons.includes(currentLesson.id)) {
        newCompletedLessons.push(currentLesson.id);
        setCompletedLessons(newCompletedLessons);
        
        const newProgress = Math.round((newCompletedLessons.length / course.lessons.length) * 100);
        setProgress(newProgress);
      }
      
      // Move to next lesson
      const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
      if (currentIndex < course.lessons.length - 1) {
        const nextLesson = course.lessons[currentIndex + 1];
        setCurrentLesson(nextLesson);
        await updateCurrentLesson(currentUser.uid, courseId, nextLesson.id);
      }
    } catch (error) {
      console.error('Error completing lesson:', error);
    }
  };

  const isLessonCompleted = (lessonId: string) => {
    return completedLessons.includes(lessonId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            <p className="mt-4 text-muted-foreground">Loading course...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <p className="text-muted-foreground">Course not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Courses</span>
        </button>

        {/* Course Header */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">{course.title}</h1>
              <p className="text-muted-foreground mb-4">{course.description}</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <BookOpen className="size-4 text-muted-foreground" />
                  <span>{course.lessonCount} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-muted-foreground" />
                  <span>{course.duration}</span>
                </div>
                <div className="px-3 py-1 bg-muted rounded-full text-foreground">
                  {course.level}
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          {currentUser && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Your Progress</span>
                <span className="text-sm font-semibold text-foreground">{progress}% Complete</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div
                  className="bg-primary h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {completedLessons.length} of {course.lessons.length} lessons completed
              </div>
            </div>
          )}
        </div>

        {/* Course Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lessons Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-4 sticky top-4">
              <h2 className="text-lg font-semibold mb-4 text-foreground">Course Content</h2>
              <div className="space-y-2">
                {course.lessons
                  .sort((a, b) => a.order - b.order)
                  .map((lesson, index) => {
                    const isCompleted = isLessonCompleted(lesson.id);
                    const isCurrent = currentLesson?.id === lesson.id;
                    const isLocked = !currentUser;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => !isLocked && handleSelectLesson(lesson)}
                        disabled={isLocked}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          isCurrent
                            ? 'bg-primary/10 border-2 border-primary'
                            : 'bg-muted hover:bg-accent border border-border'
                        } ${isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-1">
                            {isLocked ? (
                              <Lock className="size-4 text-muted-foreground" />
                            ) : isCompleted ? (
                              <CheckCircle className="size-4 text-green-600" />
                            ) : isCurrent ? (
                              <PlayCircle className="size-4 text-primary" />
                            ) : (
                              <div className="size-4 rounded-full border-2 border-border"></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className={`text-sm font-medium ${isCurrent ? 'text-foreground' : 'text-muted-foreground'}`}>
                                Lesson {index + 1}
                              </span>
                              <span className="text-xs text-muted-foreground">{lesson.duration}m</span>
                            </div>
                            <p className="text-sm text-foreground line-clamp-2">{lesson.title}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="lg:col-span-2">
            {!currentUser ? (
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <Lock className="size-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2 text-foreground">Sign in to Access Course</h3>
                <p className="text-muted-foreground mb-6">
                  You need to be signed in to view course content and track your progress.
                </p>
                <button
                  onClick={() => navigate('/login')}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Sign In
                </button>
              </div>
            ) : currentLesson ? (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">{currentLesson.title}</h2>
                    <p className="text-muted-foreground">{currentLesson.description}</p>
                  </div>
                  {isLessonCompleted(currentLesson.id) && (
                    <Award className="size-8 text-green-600" />
                  )}
                </div>

                <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="size-4" />
                    <span>{currentLesson.duration} minutes</span>
                  </div>
                </div>

                {/* Video placeholder (if video URL exists) */}
                {currentLesson.videoUrl && (
                  <div className="mb-6 bg-muted rounded-lg aspect-video flex items-center justify-center">
                    <PlayCircle className="size-16 text-muted-foreground" />
                  </div>
                )}

                {/* Lesson Content */}
                <div className="prose prose-sm max-w-none mb-8">
                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="whitespace-pre-wrap text-foreground">
                      {currentLesson.content}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <button
                    onClick={() => {
                      const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
                      if (currentIndex > 0) {
                        handleSelectLesson(course.lessons[currentIndex - 1]);
                      }
                    }}
                    disabled={course.lessons.findIndex(l => l.id === currentLesson.id) === 0}
                    className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous Lesson
                  </button>

                  {!isLessonCompleted(currentLesson.id) ? (
                    <button
                      onClick={handleCompleteLesson}
                      className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      <CheckCircle className="size-4" />
                      <span>Mark as Complete</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
                        if (currentIndex < course.lessons.length - 1) {
                          handleSelectLesson(course.lessons[currentIndex + 1]);
                        }
                      }}
                      disabled={course.lessons.findIndex(l => l.id === currentLesson.id) === course.lessons.length - 1}
                      className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>Next Lesson</span>
                      <ChevronRight className="size-4" />
                    </button>
                  )}
                </div>

                {/* Course Completion */}
                {progress === 100 && (
                  <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <Award className="size-12 mx-auto mb-3 text-green-600" />
                    <h3 className="text-xl font-semibold text-green-900 mb-2">
                      Congratulations! Course Completed!
                    </h3>
                    <p className="text-green-700">
                      You've successfully completed all lessons in this course.
                    </p>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
