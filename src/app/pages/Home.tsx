import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { CourseCard } from '../components/CourseCard';
import { ResourceCard } from '../components/ResourceCard';
import { QuickActions } from '../components/QuickActions';
import { StatCard } from '../components/StatCard';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getOverallProgress, getQuizAverage, getAchievementsCount, getUserProgress, getRecentActivities, subscribeToActivities } from '../../lib/progressService';
import { getAllCourses } from '../../lib/courseService';
import { getAllResources } from '../../lib/resourceService';
import { getAllDiscussions } from '../../lib/communityService';
import { getAllSessions, getUpcomingSessions } from '../../lib/scheduleService';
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
  Brain,
  MessageCircle,
  Calendar
} from 'lucide-react';

export default function Home() {
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalCourses: 0,
    coursesInProgress: 0,
    coursesCompleted: 0,
    averageProgress: 0,
    totalDiscussions: 0,
    totalComments: 0,
    totalResources: 0,
    totalDownloads: 0,
    upcomingSessions: 0,
    joinedSessions: 0
  });
  const [quizAverage, setQuizAverage] = useState(0);
  const [achievementsCount, setAchievementsCount] = useState(0);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [userProgress, setUserProgress] = useState<any>({});
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [allDiscussions, setAllDiscussions] = useState<any[]>([]);
  useEffect(() => {
    const loadStats = async () => {
      if (currentUser) {
        try {
        const [
          progressStats,
          quizAvg,
          achievements,
          activities,
          allCourses,
          allResources,
          allDiscussions,
          allSessions,
          upcomingSessions
        ] = await Promise.all([
          getOverallProgress(currentUser.uid),
          getQuizAverage(currentUser.uid),
          getAchievementsCount(currentUser.uid),
          getRecentActivities(currentUser.uid),
          getAllCourses(),
          getAllResources(),
          getAllDiscussions(),
          getAllSessions(),
          getUpcomingSessions()
        ]);

        // Calculate community stats
        const totalComments = allDiscussions.reduce((sum, d) => sum + d.commentCount, 0);
        const totalDownloads = allResources.reduce((sum, r) => sum + r.downloads, 0);
        const joinedSessions = allSessions.filter(s => s.participants.includes(currentUser.uid)).length;

        setStats({
          ...progressStats,
          totalDiscussions: allDiscussions.length,
          totalComments,
          totalResources: allResources.length,
          totalDownloads,
          upcomingSessions: upcomingSessions.length,
          joinedSessions
        });
        
        setQuizAverage(quizAvg);
        setAchievementsCount(achievements);
        setRecentActivities(activities);
        
        // Load enrolled courses (only show courses with progress > 0)
        const userProgressData = await getUserProgress(currentUser.uid);
        const enrolledCourseIds = Object.keys(userProgressData).filter(courseId => 
          userProgressData[courseId].progress > 0
        );
        const enrolled = allCourses.filter((course: Course) => enrolledCourseIds.includes(course.id));
        
        setUserProgress(userProgressData);
        setEnrolledCourses(enrolled);

        // Load resources
        setResources(allResources);
        setAllCourses(allCourses);
        setAllDiscussions(allDiscussions);
        } catch (error) {
          console.error('Error loading stats:', error);
        }
      }
    };

    loadStats();
  }, [currentUser]);

  // Subscribe to real-time activities updates
  useEffect(() => {
    if (currentUser) {
      const unsubscribe = subscribeToActivities(currentUser.uid, 10, (activities) => {
        setRecentActivities(activities);
      });

      return () => {
        unsubscribe();
      };
    }
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl mb-4">Welcome back, {(() => {
                if (currentUser?.displayName) return currentUser.displayName;
                if (currentUser?.email) {
                  const nameFromEmail = currentUser.email.split('@')[0];
                  return nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
                }
                return 'Student';
              })()}!</h1>
              <p className="text-blue-100 mb-6">
                Continue your economics journey. Track your progress, access learning materials,
                and master economic principles at your own pace.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/courses" className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors inline-block">
                  Resume Learning
                </Link>
                <Link to="/schedule" className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition-colors border border-blue-500 inline-block">
                  View Schedule
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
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
              title="Discussions"
              value={stats.totalDiscussions.toString()}
              change={`${stats.totalComments} comments`}
              changeType="positive"
              icon={<MessageCircle className="size-5" />}
              iconColor="bg-indigo-50 text-indigo-600"
            />
            <StatCard
              title="Resources"
              value={stats.totalResources.toString()}
              change={`${stats.totalDownloads} downloads`}
              changeType="positive"
              icon={<FileText className="size-5" />}
              iconColor="bg-teal-50 text-teal-600"
            />
            <StatCard
              title="Sessions"
              value={stats.joinedSessions.toString()}
              change={`${stats.upcomingSessions} upcoming`}
              changeType="positive"
              icon={<Calendar className="size-5" />}
              iconColor="bg-pink-50 text-pink-600"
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

        {/* AP Hub Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">AP Economics Hub</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Prepare for your AP Micro and Macro exams
              </p>
            </div>
            <Link to="/ap-macro" className="text-sm text-primary hover:underline">
              View All AP Prep
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Calculator className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AP Microeconomics</h3>
                  <p className="text-sm text-muted-foreground">Comprehensive preparation covering supply and demand, market structures, consumer behavior, and production costs with real-world applications</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">6 lessons</span> • <span>1 practice exam</span>
                </div>
                <div className="text-sm text-green-600 font-medium">Intermediate</div>
              </div>
              <Link 
                to="/ap-micro" 
                className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Start AP Micro Prep
              </Link>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                  <TrendingUp className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AP Macroeconomics</h3>
                  <p className="text-sm text-muted-foreground">In-depth study of national economies, fiscal and monetary policy, inflation, unemployment, and international trade dynamics</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">6 lessons</span> • <span>1 practice exam</span>
                </div>
                <div className="text-sm text-green-600 font-medium">Intermediate</div>
              </div>
              <Link 
                to="/ap-macro" 
                className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Start AP Macro Prep
              </Link>
            </div>
          </div>
        </section>

        {/* Community Preview */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">Community Discussions</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Join the conversation with fellow economics students
              </p>
            </div>
            <Link to="/community" className="text-sm text-primary hover:underline">
              View All Discussions
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allDiscussions.length > 0 ? (
              allDiscussions
                .sort((a, b) => b.createdAt - a.createdAt) // Sort by newest first
                .slice(0, 2) // Show only 2 most recent
                .map((discussion) => (
                  <div key={discussion.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <MessageCircle className="size-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{discussion.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {discussion.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>by {discussion.authorName}</span>
                            <span>{discussion.commentCount} replies</span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {(() => {
                              const now = Date.now();
                              const diff = now - discussion.createdAt;
                              const minutes = Math.floor(diff / (1000 * 60));
                              const hours = Math.floor(diff / (1000 * 60 * 60));
                              const days = Math.floor(diff / (1000 * 60 * 60 * 24));

                              if (minutes < 60) return `${minutes}m ago`;
                              if (hours < 24) return `${hours}h ago`;
                              return `${days}d ago`;
                            })()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <>
                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <MessageCircle className="size-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">Welcome to the Community</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Be the first to start a discussion and help fellow students learn economics.
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>No discussions yet</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                      <Users className="size-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">Join Study Groups</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Connect with other students for collaborative learning and study sessions.
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Coming soon</span>
                      </div>
                    </div>
                  </div>
                </div>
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
                      case 'discussion_created':
                        return `Created discussion: ${activity.discussionTitle}`;
                      case 'comment_created':
                        return `Commented on: ${activity.discussionTitle}`;
                      case 'discussion_liked':
                        return `Liked discussion: ${activity.discussionTitle}`;
                      case 'comment_liked':
                        return `Liked comment in: ${activity.discussionTitle}`;
                      case 'resource_downloaded':
                        return `Downloaded: ${activity.resourceTitle}`;
                      case 'session_joined':
                        return `Joined session: ${activity.sessionTitle}`;
                      default:
                        return 'Activity';
                    }
                  };

                  const getTimeAgo = (timestamp: number) => {
                    const now = new Date();
                    const activityDate = new Date(timestamp);
                    
                    // Compare dates at midnight
                    const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    const activityDateOnly = new Date(activityDate.getFullYear(), activityDate.getMonth(), activityDate.getDate());
                    const diff = nowDate.getTime() - activityDateOnly.getTime();
                    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

                    // Format time as HH:MM AM/PM
                    const formatTime = (date: Date) => {
                      const hours = date.getHours();
                      const minutes = date.getMinutes();
                      const ampm = hours >= 12 ? 'PM' : 'AM';
                      const displayHours = hours % 12 || 12;
                      const displayMinutes = minutes.toString().padStart(2, '0');
                      return `${displayHours}:${displayMinutes} ${ampm}`;
                    };

                    if (days === 0) {
                      // Today
                      return `Today at ${formatTime(activityDate)}`;
                    } else if (days === 1) {
                      // Yesterday
                      return `Yesterday at ${formatTime(activityDate)}`;
                    } else if (days === -1) {
                      // Tomorrow
                      return `Tomorrow at ${formatTime(activityDate)}`;
                    } else if (days > 0) {
                      // Past
                      if (days < 7) {
                        return `${days} days ago`;
                      } else {
                        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                                          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                        const month = monthNames[activityDate.getMonth()];
                        const day = activityDate.getDate();
                        return `${month} ${day} at ${formatTime(activityDate)}`;
                      }
                    } else {
                      // Future
                      const futureDays = Math.abs(days);
                      if (futureDays < 7) {
                        return `In ${futureDays} days`;
                      } else {
                        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                                          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                        const month = monthNames[activityDate.getMonth()];
                        const day = activityDate.getDate();
                        return `${month} ${day} at ${formatTime(activityDate)}`;
                      }
                    }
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
            <p>© 2026 EconHub. All rights reserved. Built for economics students worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}