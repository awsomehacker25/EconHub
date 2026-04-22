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
import { useLanguage } from '../../contexts/LanguageContext';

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
  const { t } = useLanguage();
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
              <h1 className="text-3xl md:text-4xl mb-4">{t('home.welcome_back', { name: (() => {
                if (currentUser?.displayName) return currentUser.displayName;
                if (currentUser?.email) {
                  const nameFromEmail = currentUser.email.split('@')[0];
                  return nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
                }
                return 'Student';
              })() })}</h1>
              <p className="text-blue-100 mb-6">{t('home.continue_journey')}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/courses" className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors inline-block">
                  {t('home.resume_learning')}
                </Link>
                <Link to="/schedule" className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition-colors border border-blue-500 inline-block">
                  {t('home.view_schedule')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <StatCard
                title={t('home.stats.courses_enrolled')}
              value={stats.totalCourses.toString()}
                change={t('home.stats.in_progress', { count: stats.coursesInProgress })}
              changeType="positive"
              icon={<GraduationCap className="size-5" />}
              iconColor="bg-blue-50 text-blue-600"
            />
            <StatCard
                title={t('home.stats.courses_completed')}
              value={stats.coursesCompleted.toString()}
                change={t('home.stats.avg_progress', { pct: stats.averageProgress })}
              changeType="positive"
              icon={<BookOpen className="size-5" />}
              iconColor="bg-green-50 text-green-600"
            />
            <StatCard
                title={t('home.stats.quiz_average')}
                value={quizAverage > 0 ? `${quizAverage}%` : '0%'}
                change={quizAverage > 0 ? t('home.stats.latest_scores') : t('home.stats.no_quizzes')}
              changeType="positive"
              icon={<Target className="size-5" />}
              iconColor="bg-purple-50 text-purple-600"
            />
            <StatCard
                title={t('home.stats.discussions')}
              value={stats.totalDiscussions.toString()}
                change={t('home.stats.comments', { count: stats.totalComments })}
              changeType="positive"
              icon={<MessageCircle className="size-5" />}
              iconColor="bg-indigo-50 text-indigo-600"
            />
            <StatCard
                title={t('home.stats.resources')}
              value={stats.totalResources.toString()}
                change={t('home.stats.downloads', { count: stats.totalDownloads })}
              changeType="positive"
              icon={<FileText className="size-5" />}
              iconColor="bg-teal-50 text-teal-600"
            />
            <StatCard
                title={t('home.stats.sessions')}
              value={stats.joinedSessions.toString()}
                change={t('home.stats.upcoming', { count: stats.upcomingSessions })}
              changeType="positive"
              icon={<Calendar className="size-5" />}
              iconColor="bg-pink-50 text-pink-600"
            />
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="mb-6 text-foreground">{t('home.quick_actions')}</h2>
          <QuickActions />
        </section>

        {/* Active Courses */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">{t('home.continue_learning')}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t('home.pick_up')}</p>
            </div>
            <Link to="/courses" className="text-sm text-primary hover:underline">{t('home.view_all_courses')}</Link>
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
                <h3 className="text-lg font-medium text-foreground mb-2">{t('home.no_courses')}</h3>
                <p className="text-muted-foreground mb-4">{t('home.start_learning')}</p>
                <Link 
                  to="/courses" 
                  className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {t('home.browse_courses')}
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Study Resources */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">{t('home.study_resources')}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t('home.access_resources')}</p>
            </div>
            <Link to="/resources" className="text-sm text-primary hover:underline">{t('home.browse_resources')}</Link>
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
              <h2 className="text-foreground">{t('home.ap_hub')}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t('home.prepare_for_ap')}</p>
            </div>
            <Link to="/ap-macro" className="text-sm text-primary hover:underline">{t('home.view_all_ap')}</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Calculator className="size-6" />
                </div>
                <div>
                      <h3 className="font-semibold text-foreground">{t('nav.ap_micro')}</h3>
                      <p className="text-sm text-muted-foreground">{t('home.ap_micro_description')}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">{t('home.lessons', { count: 6 })}</span> • <span>{t('home.practice_exam', { count: 1 })}</span>
                </div>
                <div className="text-sm text-green-600 font-medium">{t('home.difficulty')}</div>
              </div>
              <Link to="/ap-micro" className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">{t('home.start_ap_micro')}</Link>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                  <TrendingUp className="size-6" />
                </div>
                <div>
                        <h3 className="font-semibold text-foreground">{t('nav.ap_macro')}</h3>
                          <p className="text-sm text-muted-foreground">{t('home.ap_macro_description')}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">{t('home.lessons', { count: 6 })}</span> • <span>{t('home.practice_exam', { count: 1 })}</span>
                </div>
                <div className="text-sm text-green-600 font-medium">{t('home.difficulty')}</div>
              </div>
              <Link to="/ap-macro" className="w-full inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">{t('home.start_ap_macro')}</Link>
            </div>
          </div>
        </section>

        {/* Community Preview */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-foreground">{t('home.community_discussions')}</h2>
              <p className="text-sm text-muted-foreground mt-1">{t('home.join_conversation')}</p>
            </div>
            <Link to="/community" className="text-sm text-primary hover:underline">{t('home.view_all_discussions')}</Link>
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
                      <h3 className="font-semibold text-foreground mb-2">{t('home.welcome_to_community')}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{t('home.be_first_discussion')}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{t('home.no_discussions_yet')}</span>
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
                      <h3 className="font-semibold text-foreground mb-2">{t('home.join_study_groups')}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{t('home.connect_with_students')}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{t('home.coming_soon')}</span>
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
          <h2 className="mb-6 text-foreground">{t('home.recent_activity')}</h2>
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
                        return t('activity.completed_lesson', { title: ` & quiz - ${activity.lessonTitle || ''}` });
                      case 'quiz_completed':
                        return t('activity.completed_quiz', { title: activity.lessonTitle ? ` - ${activity.lessonTitle}` : '' });
                      case 'lesson_completed':
                        return t('activity.completed_lesson', { title: activity.lessonTitle ? ` - ${activity.lessonTitle}` : '' });
                      case 'course_completed':
                        return t('activity.completed_course');
                      case 'course_started':
                        return t('activity.started_course');
                      case 'discussion_created':
                        return t('activity.created_discussion', { title: activity.discussionTitle || '' });
                      case 'comment_created':
                        return t('activity.commented_on', { title: activity.discussionTitle || '' });
                      case 'discussion_liked':
                        return t('activity.liked_discussion', { title: activity.discussionTitle || '' });
                      case 'comment_liked':
                        return t('activity.liked_comment', { title: activity.discussionTitle || '' });
                      case 'resource_downloaded':
                        return t('activity.downloaded', { title: activity.resourceTitle || '' });
                      case 'session_joined':
                        return t('activity.joined_session', { title: activity.sessionTitle || '' });
                      default:
                        return t('activity.activity');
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
                      return t('time.today_at', { time: formatTime(activityDate) });
                    } else if (days === 1) {
                      // Yesterday
                      return t('time.yesterday_at', { time: formatTime(activityDate) });
                    } else if (days === -1) {
                      // Tomorrow
                      return t('time.tomorrow_at', { time: formatTime(activityDate) });
                    } else if (days > 0) {
                      // Past
                      if (days < 7) {
                        return t('time.days_ago', { n: days });
                      } else {
                        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                                          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                        const month = monthNames[activityDate.getMonth()];
                        const day = activityDate.getDate();
                        return t('time.month_day_at', { month, day, time: formatTime(activityDate) });
                      }
                    } else {
                      // Future
                      const futureDays = Math.abs(days);
                      if (futureDays < 7) {
                        return t('time.in_days', { n: futureDays });
                      } else {
                        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                                          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                        const month = monthNames[activityDate.getMonth()];
                        const day = activityDate.getDate();
                        return t('time.month_day_at', { month, day, time: formatTime(activityDate) });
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
                <h3 className="text-lg font-medium text-foreground mb-2">{t('home.no_recent_activity')}</h3>
                <p className="text-muted-foreground">{t('home.start_learning_activity')}</p>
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
              <h4 className="mb-4 text-foreground">{t('home.about')}</h4>
              <p className="text-sm text-muted-foreground">{t('home.continue_journey')}</p>
            </div>
            <div>
              <h4 className="mb-4 text-foreground">{t('home.quick_links')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/courses" className="hover:text-primary transition-colors">{t('home.course_catalog')}</Link></li>
                <li><Link to="/resources" className="hover:text-primary transition-colors">{t('home.study_resources_link')}</Link></li>
                <li><Link to="/community" className="hover:text-primary transition-colors">{t('home.discussion_forums')}</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.help_center')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-foreground">{t('home.resources_heading')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.study_guides')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.practice_tests')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.video_tutorials')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.glossary')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-foreground">{t('home.support_heading')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.faq')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.contact_us')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.terms')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('home.privacy')}</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-border text-center text-sm text-muted-foreground">
            <p>{t('home.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}