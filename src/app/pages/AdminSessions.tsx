import { useState, useEffect } from 'react';
import { getAllSessions, createSession, updateSession, deleteSession } from '../../lib/scheduleService';
import { Session } from '../../lib/types';
import { Calendar, RefreshCw, Plus, Edit, Trash2, CheckCircle, AlertCircle, Users, Clock } from 'lucide-react';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../../lib/firebase';

export default function AdminSessions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState<Session | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tutor: '',
    type: 'Live Tutoring' as Session['type'],
    date: '',
    startTime: '',
    endTime: '',
    maxParticipants: 15,
    location: 'Virtual - Zoom',
    meetingLink: ''
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const parseLocalDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const getDisplayStatus = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming';
      case 'ongoing':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const loadSessions = async () => {
    setRefreshing(true);
    try {
      const data = await getAllSessions();
      setSessions(data);
    } catch (error) {
      console.error('Error loading sessions:', error);
      setMessage({ type: 'error', text: 'Failed to load sessions' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const sessionsRef = ref(database, 'sessions');
    const unsubscribe = onValue(sessionsRef, async () => {
      await loadSessions();
    });

    return () => {
      off(sessionsRef);
    };
  }, []);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      tutor: '',
      type: 'Live Tutoring',
      date: '',
      startTime: '',
      endTime: '',
      maxParticipants: 15,
      location: 'Virtual - Zoom',
      meetingLink: ''
    });
    setEditingSession(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      // Calculate duration
      const start = new Date(`2000-01-01T${formData.startTime}`);
      const end = new Date(`2000-01-01T${formData.endTime}`);
      const duration = (end.getTime() - start.getTime()) / (1000 * 60); // in minutes

      const sessionData = {
        ...formData,
        duration,
        participants: [],
        status: 'upcoming' as const,
        createdBy: 'admin' // In a real app, get from auth
      };

      if (editingSession) {
        await updateSession(editingSession.id, sessionData);
        setMessage({ type: 'success', text: 'Session updated successfully!' });
      } else {
        await createSession(sessionData);
        setMessage({ type: 'success', text: 'Session created successfully!' });
      }

      setShowForm(false);
      resetForm();
      loadSessions();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to save session' });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (session: Session) => {
    setFormData({
      title: session.title,
      description: session.description || '',
      tutor: session.tutor,
      type: session.type,
      date: session.date,
      startTime: session.startTime,
      endTime: session.endTime,
      maxParticipants: session.maxParticipants,
      location: session.location,
      meetingLink: session.meetingLink || ''
    });
    setEditingSession(session);
    setShowForm(true);
  };

  const handleDelete = async (sessionId: string) => {
    if (!confirm('Are you sure you want to delete this session?')) return;

    try {
      await deleteSession(sessionId);
      setMessage({ type: 'success', text: 'Session deleted successfully!' });
      loadSessions();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to delete session' });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-50 text-blue-700';
      case 'ongoing': return 'bg-green-50 text-green-700';
      case 'completed': return 'bg-gray-50 text-gray-700';
      case 'cancelled': return 'bg-red-50 text-red-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Session Management</h2>
          <p className="text-muted-foreground">Create and manage study sessions</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => { setRefreshing(true); loadSessions(); }}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted disabled:opacity-50"
          >
            <RefreshCw className={`size-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            <Plus className="size-4" />
            Add Session
          </button>
        </div>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
          message.type === 'success'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="size-5" />
          ) : (
            <AlertCircle className="size-5" />
          )}
          {message.text}
        </div>
      )}

      {showForm && (
        <div className="mb-8 bg-card border border-border rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">
            {editingSession ? 'Edit Session' : 'Add New Session'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tutor</label>
                <input
                  type="text"
                  value={formData.tutor}
                  onChange={(e) => setFormData({ ...formData, tutor: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Session['type'] })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                >
                  <option value="Live Tutoring">Live Tutoring</option>
                  <option value="Group Study">Group Study</option>
                  <option value="Office Hours">Office Hours</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Participants</label>
                <input
                  type="number"
                  value={formData.maxParticipants}
                  onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Start Time</label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">End Time</label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Meeting Link *</label>
              <input
                type="url"
                value={formData.meetingLink}
                onChange={(e) => setFormData({ ...formData, meetingLink: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                placeholder="https://zoom.us/j/..."
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
              >
                {saving ? <RefreshCw className="size-4 animate-spin" /> : <CheckCircle className="size-4" />}
                {saving ? 'Saving...' : (editingSession ? 'Update Session' : 'Create Session')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <div key={session.id} className="bg-card border border-border rounded-lg p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full ${
                    session.type === 'Live Tutoring' ? 'bg-indigo-50 text-indigo-700' :
                    session.type === 'Group Study' ? 'bg-blue-50 text-blue-700' :
                    session.type === 'Office Hours' ? 'bg-cyan-50 text-cyan-700' :
                    'bg-sky-50 text-sky-700'
                  }`}>
                    {session.type}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(session.status)}`}>
                    {getDisplayStatus(session.status)}
                  </span>
                </div>
                <h4 className="mb-1 text-foreground">{session.title}</h4>
                <p className="text-sm text-muted-foreground">{session.tutor}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="size-4" />
                <span>{parseLocalDate(session.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4" />
                <span>{session.startTime} - {session.endTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4" />
                <span>{(session.participants || []).length}/{session.maxParticipants} joined</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(session)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-muted"
              >
                <Edit className="size-4" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(session.id)}
                className="px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {sessions.length === 0 && !loading && (
        <div className="text-center py-12">
          <Calendar className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No sessions yet</h3>
          <p className="text-muted-foreground mb-4">Create your first study session to get started.</p>
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            <Plus className="size-4" />
            Add Session
          </button>
        </div>
      )}
    </div>
  );
}