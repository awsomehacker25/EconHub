import { Calendar, Clock, Users, Video, ChevronRight } from 'lucide-react';
import { Header } from '../components/Header';

export default function Schedule() {
  const upcomingSessions = [
    {
      id: 1,
      title: 'Microeconomics - Supply & Demand',
      tutor: 'Dr. Sarah Johnson',
      type: 'Live Tutoring',
      date: 'Today',
      time: '2:00 PM - 3:00 PM',
      duration: '1 hour',
      participants: 8,
      maxParticipants: 15,
      location: 'Virtual - Zoom',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Macro Study Group - Fiscal Policy',
      tutor: 'Study Group',
      type: 'Group Study',
      date: 'Today',
      time: '5:00 PM - 6:30 PM',
      duration: '1.5 hours',
      participants: 12,
      maxParticipants: 20,
      location: 'Virtual - Google Meet',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'Econometrics Office Hours',
      tutor: 'Prof. Michael Chen',
      type: 'Office Hours',
      date: 'Tomorrow',
      time: '10:00 AM - 11:00 AM',
      duration: '1 hour',
      participants: 5,
      maxParticipants: 10,
      location: 'Virtual - Teams',
      status: 'available'
    },
    {
      id: 4,
      title: 'International Trade Discussion',
      tutor: 'Dr. Emily Roberts',
      type: 'Live Tutoring',
      date: 'Tomorrow',
      time: '3:00 PM - 4:00 PM',
      duration: '1 hour',
      participants: 6,
      maxParticipants: 12,
      location: 'Virtual - Zoom',
      status: 'available'
    },
    {
      id: 5,
      title: 'Game Theory Workshop',
      tutor: 'Study Group',
      type: 'Workshop',
      date: 'Dec 21',
      time: '1:00 PM - 3:00 PM',
      duration: '2 hours',
      participants: 15,
      maxParticipants: 25,
      location: 'Virtual - Zoom',
      status: 'available'
    },
    {
      id: 6,
      title: 'Macro Exam Prep Session',
      tutor: 'Dr. Sarah Johnson',
      type: 'Live Tutoring',
      date: 'Dec 22',
      time: '4:00 PM - 5:30 PM',
      duration: '1.5 hours',
      participants: 18,
      maxParticipants: 20,
      location: 'Virtual - Zoom',
      status: 'filling-fast'
    },
  ];

  const weeklySchedule = [
    { day: 'Monday', sessions: ['Micro Tutoring 2PM', 'Study Group 6PM'] },
    { day: 'Tuesday', sessions: ['Office Hours 10AM', 'Macro Discussion 3PM'] },
    { day: 'Wednesday', sessions: ['Econometrics 11AM', 'Group Study 5PM'] },
    { day: 'Thursday', sessions: ['Workshop 1PM', 'Tutoring 4PM'] },
    { day: 'Friday', sessions: ['Exam Prep 2PM', 'Review Session 5PM'] },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'filling-fast':
        return 'bg-orange-50 text-orange-700 border-orange-200';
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
                <button className="text-sm text-primary hover:underline">View Calendar</button>
              </div>

              <div className="space-y-3">
                {upcomingSessions.map((session) => (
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
                          <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(session.status)}`}>
                            {session.status === 'upcoming' ? 'Starting Soon' : 
                             session.status === 'filling-fast' ? 'Filling Fast' : 'Available'}
                          </span>
                        </div>
                        <h4 className="mb-1 text-foreground">{session.title}</h4>
                        <p className="text-sm text-muted-foreground">{session.tutor}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="size-4" />
                        <span>{session.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="size-4" />
                        <span>{session.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="size-4" />
                        <span>{session.participants}/{session.maxParticipants} joined</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Video className="size-4" />
                        <span>{session.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                        {session.status === 'upcoming' ? 'Join Session' : 'Book Spot'}
                      </button>
                      <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted transition-colors">
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
                        {day.sessions.map((session, idx) => (
                          <p key={idx} className="text-xs text-muted-foreground">
                            {session}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-lg p-5">
                <h3 className="mb-4 text-foreground">This Week</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Sessions Attended</span>
                      <span className="text-foreground">4/8</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: '50%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Study Hours</span>
                      <span className="text-foreground">12h</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Request Session */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-5 text-white">
                <h4 className="mb-2">Need Help?</h4>
                <p className="text-sm text-blue-100 mb-4">
                  Request a private tutoring session or suggest a study group topic.
                </p>
                <button className="w-full px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                  Request Session
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
