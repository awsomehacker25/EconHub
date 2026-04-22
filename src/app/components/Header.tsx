import { Bell, User, Menu, Sun, Moon, LogOut, ChevronDown, TrendingUp, TrendingDown, Search, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { useAuth } from '../../contexts/AuthContext';
import { getRecentActivities, markActivitiesAsSeen, subscribeToActivities } from '../../lib/progressService';
import { Activity, Course, Resource } from '../../lib/types';
import { getAllCourses } from '../../lib/courseService';
import { getAllResources } from '../../lib/resourceService';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import TranslationFloating from './TranslationFloating.tsx';
import { useLanguage } from '../../contexts/LanguageContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [apPrepOpen, setApPrepOpen] = useState(false);
  const [mobileAPPrepOpen, setMobileAPPrepOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const apPrepRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeToActivities(user.uid, 5, (activities) => {
        setRecentActivities(activities);
      });

      return () => {
        unsubscribe();
      };
    }
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (apPrepRef.current && !apPrepRef.current.contains(event.target as Node)) {
        setApPrepOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search functionality
  useEffect(() => {
    const performSearch = async () => {
      if (searchQuery.trim().length < 2) {
        setSearchResults([]);
        setShowSearchResults(false);
        return;
      }

      try {
        const [courses, resources] = await Promise.all([
          getAllCourses(),
          getAllResources()
        ]);

        const query = searchQuery.toLowerCase();
        const results: any[] = [];

        // Search courses
        courses.forEach((course: Course) => {
          if (course.title.toLowerCase().includes(query) || 
              course.description.toLowerCase().includes(query)) {
            results.push({
              type: 'course',
              id: course.id,
              title: course.title,
              description: course.description,
              url: `/course/${course.id}`
            });
          }
        });

        // Search resources
        resources.forEach((resource: Resource) => {
          if (resource.title.toLowerCase().includes(query) || 
              resource.description.toLowerCase().includes(query)) {
            results.push({
              type: 'resource',
              id: resource.id,
              title: resource.title,
              description: resource.description,
              url: `/resources?search=${encodeURIComponent(resource.title)}`
            });
          }
        });

        setSearchResults(results.slice(0, 8)); // Limit to 8 results
        setShowSearchResults(results.length > 0);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
        setShowSearchResults(false);
      }
    };

    const debounceTimer = setTimeout(performSearch, 300); // Debounce search
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  useEffect(() => {
    if (showNotifications && user && recentActivities.length > 0) {
      const unseenActivityIds = recentActivities
        .filter(activity => !activity.seen)
        .map(activity => activity.id);
      
      if (unseenActivityIds.length > 0) {
        markActivitiesAsSeen(user.uid, unseenActivityIds).then(() => {
          // Update local state to reflect seen status
          setRecentActivities(prev => 
            prev.map(activity => 
              unseenActivityIds.includes(activity.id) 
                ? { ...activity, seen: true } 
                : activity
            )
          );
        });
      }
    }
  }, [showNotifications, user, recentActivities]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <>
    <header className="site-header-modern sticky top-0 z-50">
      <div className="site-header-glow" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-[4.5rem] md:h-20 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 min-w-fit ml-0">
            <img src="/logo.png" alt="EconHub Logo" className="h-20 w-19 rounded-xl" />
            <div>
              <h1 className="text-foreground text-lg font-semibold tracking-tight">EconHub</h1>
            </div>
          </Link>

          {/* Desktop Center Cluster: Navigation + Search */}
          <div className="hidden lg:flex items-center justify-center gap-5">
            <nav className="flex items-center justify-center gap-7">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors ${
                  isActive('/') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.dashboard')}
              </Link>
              <Link
                to="/courses"
                className={`text-sm font-medium transition-colors ${
                  isActive('/courses') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.courses')}
              </Link>
              
              {/* AP Prep Dropdown */}
              <div className="relative" ref={apPrepRef}>
                <button
                  onClick={() => setApPrepOpen(!apPrepOpen)}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors bg-transparent border-none p-0 ${
                    isActive('/ap-macro') || isActive('/ap-micro') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t('nav.ap_prep')}
                  <ChevronDown className={`size-4 transition-transform ${apPrepOpen ? 'rotate-180' : ''}`} />
                </button>
                {apPrepOpen && (
                  <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 min-w-48 overflow-hidden">
                    <Link
                      to="/ap-macro"
                      className={`flex items-center gap-3 px-4 py-3 transition-all ${
                        isActive('/ap-macro') 
                          ? 'bg-primary/10 text-primary border-l-2 border-primary' 
                          : 'text-muted-foreground hover:bg-muted/50 hover:text-primary border-l-2 border-transparent'
                      }`}
                      onClick={() => setApPrepOpen(false)}
                    >
                      <TrendingUp className="size-4" />
                      <div className="text-left">
                        <div className="text-sm font-medium">{t('nav.ap_macro')}</div>
                      </div>
                    </Link>
                    <Link
                      to="/ap-micro"
                      className={`flex items-center gap-3 px-4 py-3 transition-all ${
                        isActive('/ap-micro') 
                          ? 'bg-primary/10 text-primary border-l-2 border-primary' 
                          : 'text-muted-foreground hover:bg-muted/50 hover:text-primary border-l-2 border-transparent'
                      }`}
                      onClick={() => setApPrepOpen(false)}
                    >
                      <TrendingDown className="size-4" />
                      <div className="text-left">
                        <div className="text-sm font-medium">{t('nav.ap_micro')}</div>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/schedule"
                className={`text-sm font-medium transition-colors ${
                  isActive('/schedule') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.schedule')}
              </Link>
              <Link
                to="/resources"
                className={`text-sm font-medium transition-colors ${
                  isActive('/resources') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.resources')}
              </Link>
              <Link
                to="/community"
                className={`text-sm font-medium transition-colors ${
                  isActive('/community') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.community')}
              </Link>
            </nav>

            <div className="relative" ref={searchRef}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={t('nav.search_placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery.trim().length >= 2 && setShowSearchResults(true)}
                  className="pl-10 pr-4 py-2 w-44 bg-white/60 dark:bg-black/20 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchResults(false);
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-muted rounded"
                  >
                    <X className="size-3 text-muted-foreground" />
                  </button>
                )}
              </div>

              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                  {searchResults.map((result) => (
                    <Link
                      key={`${result.type}-${result.id}`}
                      to={result.url}
                      onClick={() => {
                        setShowSearchResults(false);
                        setSearchQuery('');
                      }}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border last:border-b-0"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {result.type === 'course' ? (
                          <div className="size-2 bg-primary rounded-full"></div>
                        ) : (
                          <div className="size-2 bg-secondary rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">{result.title}</div>
                        <div className="text-xs text-muted-foreground truncate">{result.description}</div>
                        <div className="text-xs text-primary capitalize mt-1">{result.type}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center justify-end gap-2">
            {/* Removed mobile search icon to reduce header clutter on small screens */}

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative p-2.5 hover:bg-muted/70 rounded-full transition-colors flex items-center justify-center w-10 h-10"
            >
              <Sun className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 text-muted-foreground rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 text-muted-foreground rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </button>
            <Dialog open={showNotifications} onOpenChange={setShowNotifications}>
              <DialogTrigger asChild>
                <button className="p-2.5 hover:bg-muted/70 rounded-full transition-colors relative flex items-center justify-center w-10 h-10">
                  <Bell className="size-5 text-muted-foreground" />
                  {recentActivities.some(activity => !activity.seen) && (
                    <span className="absolute top-1 right-1 size-2 bg-destructive rounded-full"></span>
                  )}
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                  <DialogTitle>{t('header.recent_activity')}</DialogTitle>
                  <DialogDescription>
                    {t('header.latest_actions')}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {recentActivities.length > 0 ? (
                    recentActivities.map((activity) => {
                      const getActivityText = () => {
                        switch (activity.type) {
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
                        <div key={activity.id} className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-sm text-foreground mb-1">{getActivityText()}</p>
                          <p className="text-xs text-muted-foreground">{getTimeAgo(activity.timestamp)}</p>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-6">
                      <Bell className="size-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">{t('header.no_recent')}</p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            {/* Language selector moved to floating modal (TranslationFloating) */}
            <button className="p-2.5 dark:bg-black/20 border border-border rounded-full transition-colors flex items-center justify-center w-10 h-10">
              <User className="size-5 text-muted-foreground" />
            </button>
            <button
              onClick={handleLogout}
              className="hidden lg:flex p-2.5 hover:bg-destructive/10 rounded-full transition-colors items-center justify-center w-10 h-10 group"
              title="Logout"
            >
              <LogOut className="size-5 text-muted-foreground group-hover:text-destructive" />
            </button>
            <button
              className="lg:hidden p-2 hover:bg-muted/70 rounded-full transition-colors flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="size-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4">
            <nav className="flex flex-col gap-3">
              <Link
                to="/"
                className={`py-2 transition-colors ${
                  isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.dashboard')}
              </Link>
              <Link
                to="/courses"
                className={`py-2 transition-colors ${
                  isActive('/courses') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.courses')}
              </Link>
              
              {/* Mobile AP Prep */}
              <div className="py-2">
                <button
                  onClick={() => setMobileAPPrepOpen(!mobileAPPrepOpen)}
                  className={`flex items-center gap-1 transition-colors w-full text-left bg-transparent border-none p-0 font-normal ${
                    isActive('/ap-macro') || isActive('/ap-micro') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  {t('nav.ap_prep')}
                  <ChevronDown className={`size-4 transition-transform ${mobileAPPrepOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileAPPrepOpen && (
                  <div className="mt-2 ml-4 flex flex-col gap-2">
                    <Link
                      to="/ap-macro"
                      className={`flex items-center gap-2 py-2 px-2 rounded transition-all ${
                        isActive('/ap-macro') 
                          ? 'bg-primary/10 text-primary' 
                          : 'text-muted-foreground hover:bg-muted/50 hover:text-primary'
                      }`}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileAPPrepOpen(false);
                      }}
                    >
                      <TrendingUp className="size-4" />
                      <div>
                        <div className="text-sm font-medium">{t('nav.ap_macro')}</div>
                        {/* <div className="text-xs opacity-70">Macroeconomics</div> */}
                      </div>
                    </Link>
                    <Link
                      to="/ap-micro"
                      className={`flex items-center gap-2 py-2 px-2 rounded transition-all ${
                        isActive('/ap-micro') 
                          ? 'bg-primary/10 text-primary' 
                          : 'text-muted-foreground hover:bg-muted/50 hover:text-primary'
                      }`}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileAPPrepOpen(false);
                      }}
                    >
                      <TrendingDown className="size-4" />
                      <div>
                        <div className="text-sm font-medium">{t('nav.ap_micro')}</div>
                          {/* <div className="text-xs opacity-70">Microeconomics</div> */}
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/schedule"
                className={`py-2 transition-colors ${
                  isActive('/schedule') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.schedule')}
              </Link>
              <Link
                to="/resources"
                className={`py-2 transition-colors ${
                  isActive('/resources') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.resources')}
              </Link>
              <Link
                to="/community"
                className={`py-2 transition-colors ${
                  isActive('/community') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.community')}
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 py-2 text-destructive hover:text-destructive/80 transition-colors text-left"
              >
                <LogOut className="size-4" />
                {t('nav.logout')}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
    <TranslationFloating />
    </>
  );
}
