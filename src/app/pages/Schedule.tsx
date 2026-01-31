import { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Video, ChevronRight, RefreshCw, X, MapPin, Link as LinkIcon, Send } from 'lucide-react';
import { Header } from '../components/Header';
import { getUpcomingSessions, getWeeklySessions, getUserWeeklyStats, joinSession, leaveSession, requestSession } from '../../lib/scheduleService';
import { useAuth } from '../../contexts/AuthContext';
import { Session, SessionRequest } from '../../lib/types';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../../lib/firebase';

export default function Schedule() {
  const { user } = useAuth();
  const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);
  const [weeklySchedule, setWeeklySchedule] = useState<{ day: string; sessions: Session[] }[]>([]);
  const [weeklyStats, setWeeklyStats] = useState<{ sessionsAttended: number; totalSessions: number; totalHours: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [joiningSession, setJoiningSession] = useState<string | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestingSession, setRequestingSession] = useState(false);
  const [requestForm, setRequestForm] = useState({
    type: 'Live Tutoring' as SessionRequest['type'],
    subject: '',
    topic: '',
    preferredDate: '',
    preferredTime: '',
    duration: 60,
    additionalNotes: ''
  });

  const parseLocalDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const loadData = async () => {
    setLoading(true);
    try {
      // Get upcoming sessions
      const sessions = await getUpcomingSessions();
      setUpcomingSessions(sessions);

      // Get this week's sessions for the schedule overview
      const now = new Date();
      const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      const startDate = formatLocalDate(startOfWeek);
      const endDate = formatLocalDate(endOfWeek);

      const weekSessions = await getWeeklySessions(startDate, endDate);

      // Group by day
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const schedule = days.map(day => {
        const daySessions = weekSessions.filter(session => {
          const sessionDate = parseLocalDate(session.date);
          return days[sessionDate.getDay()] === day;
        });
        return { day, sessions: daySessions };
      });
      setWeeklySchedule(schedule);

      // Get user stats if logged in
      if (user) {
        const stats = await getUserWeeklyStats(user.uid, startDate, endDate);
        setWeeklyStats(stats);
      }
    } catch (error) {
      console.error('Error loading schedule data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const sessionsRef = ref(database, 'sessions');
    const unsubscribe = onValue(sessionsRef, async () => {
      await loadData();
    });

    return () => {
      off(sessionsRef);
    };
  }, [user]);

  const handleJoinSession = async (session: Session) => {
    if (!user) {
      alert('Please log in to join sessions');
      return;
    }

    setJoiningSession(session.id);
    try {
      // Open meeting link in new tab
      window.open(session.meetingLink, '_blank');
      
      await joinSession(session.id, user.uid);
      loadData(); // Refresh data
    } catch (error: any) {
      alert(error.message || 'Failed to join session');
    } finally {
      setJoiningSession(null);
    }
  };

  const handleLeaveSession = async (sessionId: string) => {
    if (!user) return;

    try {
      await leaveSession(sessionId, user.uid);
      loadData(); // Refresh data
    } catch (error: any) {
      alert(error.message || 'Failed to leave session');
    }
  };

  const handleRequestSession = async () => {
    if (!user) {
      alert('Please log in to request a session');
      return;
    }

    if (!requestForm.subject.trim() || !requestForm.topic.trim() || !requestForm.preferredDate || !requestForm.preferredTime) {
      alert('Please fill in all required fields');
      return;
    }

    setRequestingSession(true);
    try {
      await requestSession({
        userId: user.uid,
        userName: user.displayName || user.email || 'Anonymous',
        userEmail: user.email || '',
        type: requestForm.type,
        subject: requestForm.subject.trim(),
        topic: requestForm.topic.trim(),
        preferredDate: requestForm.preferredDate,
        preferredTime: requestForm.preferredTime,
        duration: requestForm.duration,
        additionalNotes: requestForm.additionalNotes.trim()
      });

      alert('Session request submitted successfully! We will review your request and get back to you soon.');
      setShowRequestModal(false);
      setRequestForm({
        type: 'Live Tutoring',
        subject: '',
        topic: '',
        preferredDate: '',
        preferredTime: '',
        duration: 60,
        additionalNotes: ''
      });
    } catch (error: any) {
      alert(error.message || 'Failed to submit session request');
    } finally {
      setRequestingSession(false);
    }
  };

  const handleShowDetails = (session: Session) => {
    setSelectedSession(session);
    setShowDetailsModal(true);
  };

  const getDisplayStatusColor = (displayStatus: string) => {
    switch (displayStatus) {
      case 'Upcoming':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Starting Soon':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'In Progress':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'Completed':
        return 'bg-gray-50 text-gray-700 border-gray-200';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Live Tutoring':
        return 'bg-indigo-50 text-indigo-700';
      case 'Group Study':
        return 'bg-blue-50 text-blue-700';
      case 'Office Hours':
        return 'bg-cyan-50 text-cyan-700';
      case 'Workshop':
        return 'bg-sky-50 text-sky-700';
      default:
        return 'bg-gray-50 text-gray-700';
    }
  };

  const formatSessionTime = (session: Session) => {
    const date = parseLocalDate(session.date);
    // Use local date for today/tomorrow calculations
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    let dateStr = date.toLocaleDateString();
    if (date.toDateString() === today.toDateString()) dateStr = 'Today';
    else if (date.toDateString() === tomorrow.toDateString()) dateStr = 'Tomorrow';

    return `${dateStr}, ${session.startTime} - ${session.endTime}`;
  };

  const isUserJoined = (session: Session) => {
    return user && (session.participants || []).includes(user.uid);
  };

  const getDisplayStatus = (session: Session) => {
    if (session.status === 'ongoing') return 'In Progress';
    if (session.status === 'completed') return 'Completed';
    if (session.status === 'cancelled') return 'Cancelled';

    // For upcoming sessions, check if starting soon (within 6 hours)
    const now = new Date();
    const sessionDateTime = new Date(`${session.date}T${session.startTime}`);
    const timeDiff = sessionDateTime.getTime() - now.getTime();
    const hoursDiff = timeDiff / (1000 * 60 * 60);

    if (hoursDiff <= 6 && hoursDiff > 0) {
      return 'Starting Soon';
    }

    return 'Upcoming';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-20">
          <RefreshCw className="size-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div>
            <h2 className="mb-2 text-foreground">Schedule & Sessions</h2>
            <p className="text-muted-foreground">
              Join live tutoring sessions, study groups, and workshops
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Schedule */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-foreground">Upcoming Sessions</h3>
                <button 
                  onClick={loadData}
                  disabled={loading}
                  className="text-sm text-primary hover:underline disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </button>
              </div>

              <div className="space-y-3">
                {upcomingSessions.slice(0, 6).map((session) => (
                  <div
                    key={session.id}
                    className="bg-card border border-border rounded-lg p-5 hover:border-primary/30 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs px-2.5 py-1 rounded-full ${getTypeColor(session.type)}`}>
                            {session.type}
                          </span>
                          <span className={`text-xs px-2.5 py-1 rounded-full border ${getDisplayStatusColor(getDisplayStatus(session))}`}>
                            {getDisplayStatus(session)}
                          </span>
                        </div>
                        <h4 className="mb-1 text-foreground">{session.title}</h4>
                        <p className="text-sm text-muted-foreground">{session.tutor}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="size-4" />
                        <span>{formatSessionTime(session)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="size-4" />
                        <span>{Math.round(session.duration)} min</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="size-4" />
                        <span>{(session.participants || []).length}/{session.maxParticipants} joined</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Video className="size-4" />
                        <span>{session.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {isUserJoined(session) ? (
                        <button 
                          onClick={() => handleLeaveSession(session.id)}
                          className="flex-1 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                        >
                          Leave Session
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleJoinSession(session)}
                          disabled={joiningSession === session.id || (session.participants || []).length >= session.maxParticipants}
                          className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
                        >
                          {joiningSession === session.id ? 'Joining...' : 
                           (session.participants || []).length >= session.maxParticipants ? 'Full' : 'Join Session'}
                        </button>
                      )}
                      <button 
                        onClick={() => handleShowDetails(session)}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {upcomingSessions.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="size-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No upcoming sessions</h3>
                  <p className="text-muted-foreground">Check back later for new study sessions.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Weekly Overview */}
              <div className="bg-card border border-border rounded-lg p-5">
                <h3 className="mb-4 text-foreground">Weekly Schedule</h3>
                <div className="space-y-3">
                  {weeklySchedule.map((day, index) => (
                    <div key={index} className="border-l-2 border-primary pl-3">
                      <p className="text-sm mb-1 text-foreground">{day.day}</p>
                      <div className="space-y-1">
                        {(day.sessions || []).length > 0 ? (day.sessions || []).map((session, idx) => (
                          <p key={idx} className="text-xs text-muted-foreground">
                            {session.title} ({session.startTime})
                          </p>
                        )) : (
                          <p className="text-xs text-muted-foreground">No sessions</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-lg p-5">
                <h3 className="mb-4 text-foreground">This Week</h3>
                {user && weeklyStats ? (
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-muted-foreground">Sessions Attended</span>
                        <span className="text-foreground">{weeklyStats.sessionsAttended}/{weeklyStats.totalSessions}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full" 
                          style={{ width: weeklyStats.totalSessions > 0 ? `${(weeklyStats.sessionsAttended / weeklyStats.totalSessions) * 100}%` : '0%' }} 
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-muted-foreground">Study Hours</span>
                        <span className="text-foreground">{weeklyStats.totalHours}h</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full" 
                          style={{ width: `${Math.min((weeklyStats.totalHours / 20) * 100, 100)}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground mb-2">
                      {user ? 'No session data available' : 'Log in to see your stats'}
                    </p>
                    {!user && (
                      <button className="text-sm text-primary hover:underline">
                        Sign In
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Request Session */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-5 text-white">
                <h4 className="mb-2">Need Help?</h4>
                <p className="text-sm text-blue-100 mb-4">
                  Request a private tutoring session or suggest a study group topic.
                </p>
                <button 
                  onClick={() => setShowRequestModal(true)}
                  className="w-full px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                >
                  Request Session
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Session Details Modal */}
      {showDetailsModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${getTypeColor(selectedSession.type)}`}>
                      {selectedSession.type}
                    </span>
                    <span className={`text-xs px-2.5 py-1 rounded-full border ${getDisplayStatusColor(getDisplayStatus(selectedSession))}`}>
                      {getDisplayStatus(selectedSession)}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-1">{selectedSession.title}</h2>
                  <p className="text-muted-foreground">{selectedSession.tutor}</p>
                </div>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              {selectedSession.description && (
                <div className="mb-6">
                  <h3 className="font-medium text-foreground mb-2">Description</h3>
                  <p className="text-muted-foreground">{selectedSession.description}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="size-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{formatSessionTime(selectedSession)}</p>
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="size-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{Math.round(selectedSession.duration)} minutes</p>
                    <p className="text-sm text-muted-foreground">Duration</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users className="size-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{(selectedSession.participants || []).length}/{selectedSession.maxParticipants}</p>
                    <p className="text-sm text-muted-foreground">Participants</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="size-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{selectedSession.location}</p>
                    <p className="text-sm text-muted-foreground">Location</p>
                  </div>
                </div>
              </div>

              {selectedSession.meetingLink && (
                <div className="mb-6">
                  <h3 className="font-medium text-foreground mb-2">Meeting Link</h3>
                  <a
                    href={selectedSession.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    <LinkIcon className="size-4" />
                    {selectedSession.meetingLink}
                  </a>
                </div>
              )}

              <div className="flex gap-3">
                {isUserJoined(selectedSession) ? (
                  <button
                    onClick={() => {
                      handleLeaveSession(selectedSession.id);
                      setShowDetailsModal(false);
                    }}
                    className="flex-1 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Leave Session
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      handleJoinSession(selectedSession);
                      setShowDetailsModal(false);
                    }}
                    disabled={joiningSession === selectedSession.id || (selectedSession.participants || []).length >= selectedSession.maxParticipants}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
                  >
                    {joiningSession === selectedSession.id ? 'Joining...' :
                     (selectedSession.participants || []).length >= selectedSession.maxParticipants ? 'Full' : 'Join Session'}
                  </button>
                )}
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request Session Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card border border-border rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-1">Request a Session</h2>
                  <p className="text-muted-foreground">Submit a request for a tutoring session or study group</p>
                </div>
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Session Type</label>
                  <select
                    value={requestForm.type}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, type: e.target.value as SessionRequest['type'] }))}
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Live Tutoring">Live Tutoring</option>
                    <option value="Group Study">Group Study</option>
                    <option value="Office Hours">Office Hours</option>
                    <option value="Workshop">Workshop</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                  <input
                    type="text"
                    value={requestForm.subject}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="e.g., AP Macroeconomics, Microeconomics"
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Topic *</label>
                  <input
                    type="text"
                    value={requestForm.topic}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, topic: e.target.value }))}
                    placeholder="e.g., Supply and Demand, Fiscal Policy"
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      value={requestForm.preferredDate}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, preferredDate: e.target.value }))}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Preferred Time *</label>
                    <input
                      type="time"
                      value={requestForm.preferredTime}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, preferredTime: e.target.value }))}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Duration (minutes)</label>
                  <select
                    value={requestForm.duration}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value={30}>30 minutes</option>
                    <option value={60}>60 minutes</option>
                    <option value={90}>90 minutes</option>
                    <option value={120}>120 minutes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Additional Notes</label>
                  <textarea
                    value={requestForm.additionalNotes}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, additionalNotes: e.target.value }))}
                    placeholder="Any specific requirements or questions..."
                    rows={3}
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleRequestSession}
                  disabled={requestingSession}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                >
                  {requestingSession ? 'Submitting...' : 'Submit Request'}
                  <Send className="size-4" />
                </button>
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
