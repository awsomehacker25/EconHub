import { Search, Bell, User, Menu, Sun, Moon, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { useAuth } from '../../contexts/AuthContext';
import { getRecentActivities, markActivitiesAsSeen, subscribeToActivities } from '../../lib/progressService';
import { Activity } from '../../lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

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
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="EconHub Logo" className="h-12 w-12" />
            <div>
              <h1 className="text-foreground">EconHub</h1>
              <p className="text-xs text-muted-foreground">Student Learning Center</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`transition-colors ${
                isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/courses"
              className={`transition-colors ${
                isActive('/courses') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Courses
            </Link>
            <Link
              to="/ap-macro"
              className={`transition-colors ${
                isActive('/ap-macro') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              AP Macro
            </Link>
            <Link
              to="/ap-micro"
              className={`transition-colors ${
                isActive('/ap-micro') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              AP Micro
            </Link>
            <Link
              to="/schedule"
              className={`transition-colors ${
                isActive('/schedule') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Schedule
            </Link>
            <Link
              to="/resources"
              className={`transition-colors ${
                isActive('/resources') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Resources
            </Link>
            <Link
              to="/community"
              className={`transition-colors ${
                isActive('/community') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Community
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
              <Search className="size-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search...</span>
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative p-3 hover:bg-muted rounded-lg transition-colors flex items-center justify-center w-11 h-11"
            >
              <Sun className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 text-muted-foreground rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 text-muted-foreground rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </button>
            <Dialog open={showNotifications} onOpenChange={setShowNotifications}>
              <DialogTrigger asChild>
                <button className="p-3 hover:bg-muted rounded-lg transition-colors relative flex items-center justify-center w-11 h-11">
                  <Bell className="size-5 text-muted-foreground" />
                  {recentActivities.some(activity => !activity.seen) && (
                    <span className="absolute top-1 right-1 size-2 bg-destructive rounded-full"></span>
                  )}
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                  <DialogTitle>Recent Activity</DialogTitle>
                  <DialogDescription>
                    Your latest actions across the platform
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {recentActivities.length > 0 ? (
                    recentActivities.map((activity) => {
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
                            return `${days}d ago`;
                          } else {
                            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                                              'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                            const month = monthNames[activityDate.getMonth()];
                            const day = activityDate.getDate();
                            return `${month} ${day}`;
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
                            return `${month} ${day}`;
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
                      <p className="text-sm text-muted-foreground">No recent activity</p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <button className="p-3 hover:bg-muted rounded-lg transition-colors flex items-center justify-center w-11 h-11">
              <User className="size-5 text-muted-foreground" />
            </button>
            <button
              onClick={handleLogout}
              className="hidden md:flex p-3 hover:bg-destructive/10 rounded-lg transition-colors items-center justify-center w-11 h-11 group"
              title="Logout"
            >
              <LogOut className="size-5 text-muted-foreground group-hover:text-destructive" />
            </button>
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="size-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-3">
              <Link
                to="/"
                className={`py-2 transition-colors ${
                  isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/courses"
                className={`py-2 transition-colors ${
                  isActive('/courses') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                to="/ap-macro"
                className={`py-2 transition-colors ${
                  isActive('/ap-macro') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                AP Macro
              </Link>
              <Link
                to="/ap-micro"
                className={`py-2 transition-colors ${
                  isActive('/ap-micro') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                AP Micro
              </Link>
              <Link
                to="/schedule"
                className={`py-2 transition-colors ${
                  isActive('/schedule') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Schedule
              </Link>
              <Link
                to="/resources"
                className={`py-2 transition-colors ${
                  isActive('/resources') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <Link
                to="/community"
                className={`py-2 transition-colors ${
                  isActive('/community') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Community
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 py-2 text-destructive hover:text-destructive/80 transition-colors text-left"
              >
                <LogOut className="size-4" />
                Logout
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
