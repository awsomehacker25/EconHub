import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { CourseCard } from '../components/CourseCard';
import { ResourceCard } from '../components/ResourceCard';
import { QuickActions } from '../components/QuickActions';
import { StatCard } from '../components/StatCard';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getOverallProgress, getQuizAverage, getAchievementsCount, getUserProgress, getRecentActivities } from '../../lib/progressService';
import { getAllCourses } from '../../lib/courseService';
import { getAllResources } from '../../lib/resourceService';
import { Course, Activity, Resource } from '../../lib/types';
import {
  TrendingUp,
  Calculator,
  BookOpen,
  Users,
  FileText,
  Video,
  Library,
  Target,
  Award,
  GraduationCap,
  Brain
} from 'lucide-react';

export default function Home() {
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalCourses: 0,
    coursesInProgress: 0,
    coursesCompleted: 0,
    averageProgress: 0
  });
  const [quizAverage, setQuizAverage] = useState(0);
  const [achievementsCount, setAchievementsCount] = useState(0);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [userProgress, setUserProgress] = useState<any>({});
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  useEffect(() => {
    const loadStats = async () => {
      if (currentUser) {
        try {
          const progressStats = await getOverallProgress(currentUser.uid);
          const quizAvg = await getQuizAverage(currentUser.uid);
          const achievements = await getAchievementsCount(currentUser.uid);
          const activities = await getRecentActivities(currentUser.uid);
          
          setStats(progressStats);
          setQuizAverage(quizAvg);
          setAchievementsCount(achievements);
          setRecentActivities(activities);
          
          // Load enrolled courses
          const userProgressData = await getUserProgress(currentUser.uid);
          const allCourses = await getAllCourses();
          const enrolledCourseIds = Object.keys(userProgressData);
          const enrolled = allCourses.filter((course: Course) => enrolledCourseIds.includes(course.id));
          
          setUserProgress(userProgressData);
          setEnrolledCourses(enrolled);

          // Load resources
          const resourcesData = await getAllResources();
          setResources(resourcesData);
        } catch (error) {
          console.error('Error loading stats:', error);
        }
      }
    };

    loadStats();
  }, [currentUser]);
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl mb-4">Welcome back, Student!</h1>
              <p className="text-blue-100 mb-6">
                Continue your economics journey. Track your progress, access learning materials,
                and master economic principles at your own pace.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  Resume Learning
                </button>
                <button className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition-colors border border-blue-500">
                  View Schedule
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Courses Enrolled"
              value={stats.totalCourses.toString()}
              change={`${stats.coursesInProgress} in progress`}
              changeType="positive"
              icon={<GraduationCap className="size-5" />}
              iconColor="bg-blue-50 text-blue-600"
            />
            <StatCard
              title="Courses Completed"
              value={stats.coursesCompleted.toString()}
              change={`${stats.averageProgress}% avg progress`}
              changeType="positive"
              icon={<BookOpen className="size-5" />}
              iconColor="bg-green-50 text-green-600"
            />
            <StatCard
              title="Quiz Average"
              value={quizAverage > 0 ? `${quizAverage}%` : "0%"}
              change={quizAverage > 0 ? "Latest scores" : "No quizzes taken"}
              changeType="positive"
              icon={<Target className="size-5" />}
              iconColor="bg-purple-50 text-purple-600"
            />
            <StatCard
              title="Achievements"
              value={achievementsCount.toString()}
              change={achievementsCount > 0 ? `${achievementsCount} earned` : "Start learning"}
              changeType="positive"
              icon={<Award className="size-5" />}
              iconColor="bg-orange-50 text-orange-600"
            />
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="mb-6 text-foreground">Quick Actions</h2>
          <QuickActions />
        </section>

        {/* Active Courses */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">Continue Learning</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Pick up where you left off
              </p>
            </div>
            <Link to="/courses" className="text-sm text-primary hover:underline">
              View All Courses
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.length > 0 ? (
              enrolledCourses.slice(0, 6).map((course) => {
                // Get progress for this course
                const courseProgressData = userProgress[course.id];
                const progress = courseProgressData?.progress || 0;
                
                return (
                  <CourseCard
                    key={course.id}
                    title={course.title}
                    description={course.description}
                    icon={<BookOpen className="size-6" />}
                    color="bg-blue-50 text-blue-600"
                    progress={progress}
                    lessonCount={course.lessons?.length || 0}
                    onClick={() => navigate(`/course/${course.id}`)}
                  />
                );
              })
            ) : (
              <div className="col-span-full text-center py-12">
                <BookOpen className="size-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No courses enrolled yet</h3>
                <p className="text-muted-foreground mb-4">Start your learning journey by enrolling in a course.</p>
                <Link 
                  to="/courses" 
                  className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Browse Courses
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Study Resources */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">Study Resources</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Access study guides, notes, and supplementary materials
              </p>
            </div>
            <Link to="/resources" className="text-sm text-primary hover:underline">
              Browse All Resources
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.length > 0 ? (
              resources.slice(0, 6).map((resource) => {
                // Determine icon based on category
                const getIconConfig = () => {
                  switch (resource.category) {
                    case 'Study Guides':
                      return { icon: <FileText className="size-5" />, color: 'bg-blue-50 text-blue-600' };
                    case 'Video Tutorials':
                      return { icon: <Video className="size-5" />, color: 'bg-green-50 text-green-600' };
                    case 'Practice Tests':
                      return { icon: <Target className="size-5" />, color: 'bg-purple-50 text-purple-600' };
                    case 'Interactive Guides':
                      return { icon: <Library className="size-5" />, color: 'bg-orange-50 text-orange-600' };
                    default:
                      return { icon: <FileText className="size-5" />, color: 'bg-gray-50 text-gray-600' };
                  }
                };

                const iconConfig = getIconConfig();

                return (
                  <ResourceCard
                    key={resource.id}
                    title={resource.title}
                    type={resource.category}
                    icon={iconConfig.icon}
                    iconColor={iconConfig.color}
                    downloads={resource.downloads}
                  />
                );
              })
            ) : (
              <>
                <ResourceCard
                  title="Microeconomics Complete Notes"
                  type="PDF Document"
                  icon={<FileText className="size-5" />}
                  iconColor="bg-blue-50 text-blue-600"
                  downloads={1243}
                />
                <ResourceCard
                  title="Supply and Demand Analysis"
                  type="Video Tutorial"
                  icon={<Video className="size-5" />}
                  iconColor="bg-green-50 text-green-600"
                  downloads={892}
                />
                <ResourceCard
                  title="Macro Policy Case Studies"
                  type="PDF Document"
                  icon={<FileText className="size-5" />}
                  iconColor="bg-purple-50 text-purple-600"
                  downloads={756}
                />
                <ResourceCard
                  title="Statistical Analysis Guide"
                  type="Interactive Guide"
                  icon={<Library className="size-5" />}
                  iconColor="bg-orange-50 text-orange-600"
                  downloads={654}
                />
                <ResourceCard
                  title="Economic Models Explained"
                  type="Video Series"
                  icon={<Video className="size-5" />}
                  iconColor="bg-pink-50 text-pink-600"
                  downloads={987}
                />
                <ResourceCard
                  title="Exam Preparation Kit"
                  type="Study Bundle"
                  icon={<Target className="size-5" />}
                  iconColor="bg-indigo-50 text-indigo-600"
                  downloads={1432}
                />
              </>
            )}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mb-12">
          <h2 className="mb-6 text-foreground">Recent Activity</h2>
          <div className="bg-card border border-border rounded-lg divide-y divide-border">
            {recentActivities.length > 0 ? (
              (() => {
                // Group activities by lesson to combine lesson + quiz
                const groupedActivities: any[] = [];
                const processed = new Set();

                recentActivities.forEach((activity, index) => {
                  if (processed.has(index)) return;

                  // Check if this is a lesson completion
                  if (activity.type === 'lesson_completed' && activity.lessonTitle) {
                    // Look for matching quiz within next few activities
                    const matchingQuizIndex = recentActivities.findIndex((a, i) => 
                      i > index && 
                      !processed.has(i) &&
                      a.type === 'quiz_completed' &&
                      a.lessonTitle === activity.lessonTitle &&
                      Math.abs(a.timestamp - activity.timestamp) < 60000 // Within 1 minute
                    );

                    if (matchingQuizIndex !== -1) {
                      // Combine lesson + quiz
                      const quiz = recentActivities[matchingQuizIndex];
                      groupedActivities.push({
                        ...activity,
                        type: 'lesson_and_quiz',
                        score: quiz.score
                      });
                      processed.add(index);
                      processed.add(matchingQuizIndex);
                      return;
                    }
                  }

                  // If not combined, add as-is
                  groupedActivities.push(activity);
                  processed.add(index);
                });

                return groupedActivities.map((activity) => {
                  const getActivityText = () => {
                    switch (activity.type) {
                      case 'lesson_and_quiz':
                        return `Completed lesson & quiz - ${activity.lessonTitle}`;
                      case 'quiz_completed':
                        return `Completed quiz${activity.lessonTitle ? ` - ${activity.lessonTitle}` : ''}`;
                      case 'lesson_completed':
                        return `Completed lesson${activity.lessonTitle ? ` - ${activity.lessonTitle}` : ''}`;
                      case 'course_completed':
                        return 'Completed course';
                      case 'course_started':
                        return 'Started course';
                      default:
                        return 'Activity';
                    }
                  };

                  const getTimeAgo = (timestamp: number) => {
                    const now = Date.now();
                    const diff = now - timestamp;
                    const hours = Math.floor(diff / (1000 * 60 * 60));
                    const days = Math.floor(hours / 24);

                    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
                    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
                    return 'Just now';
                  };

                  return (
                    <div key={activity.id} className="p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-foreground mb-1">{getActivityText()}</p>
                          <p className="text-sm text-muted-foreground">{activity.courseTitle}</p>
                        </div>
                        <div className="text-right">
                          {activity.score != null && (
                            <p className="text-sm text-green-600 mb-1">{activity.score}%</p>
                          )}
                          <p className="text-xs text-muted-foreground">{getTimeAgo(activity.timestamp)}</p>
                        </div>
                      </div>
                    </div>
                  );
                });
              })()
            ) : (
              <div className="p-8 text-center">
                <BookOpen className="size-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No recent activity</h3>
                <p className="text-muted-foreground">Start learning to see your activity here.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="mb-4 text-foreground">About EconHub</h4>
              <p className="text-sm text-muted-foreground">
                Your comprehensive platform for mastering economics through structured courses and collaborative learning.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/courses" className="hover:text-primary transition-colors">Course Catalog</Link></li>
                <li><Link to="/resources" className="hover:text-primary transition-colors">Study Resources</Link></li>
                <li><Link to="/community" className="hover:text-primary transition-colors">Discussion Forums</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-foreground">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Study Guides</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Practice Tests</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Video Tutorials</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Glossary</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-foreground">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 EconHub. All rights reserved. Built for economics students worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}