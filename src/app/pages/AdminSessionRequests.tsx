import { useState, useEffect } from 'react';
import { getAllSessionRequests, updateSessionRequestStatus, createSession } from '../../lib/scheduleService';
import { SessionRequest, Session } from '../../lib/types';
import { Calendar, RefreshCw, CheckCircle, XCircle, Clock, User, Mail, MessageSquare, AlertCircle } from 'lucide-react';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../../lib/firebase';

export default function AdminSessionRequests() {
  const [requests, setRequests] = useState<SessionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadRequests = async () => {
    setRefreshing(true);
    try {
      const data = await getAllSessionRequests();
      // Sort by created date, newest first
      data.sort((a, b) => b.createdAt - a.createdAt);
      setRequests(data);
    } catch (error) {
      console.error('Error loading session requests:', error);
      setMessage({ type: 'error', text: 'Failed to load session requests' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const requestsRef = ref(database, 'sessionRequests');
    const unsubscribe = onValue(requestsRef, async () => {
      await loadRequests();
    });

    return () => {
      off(requestsRef);
    };
  }, []);

  const handleStatusUpdate = async (requestId: string, status: SessionRequest['status']) => {
    setUpdating(requestId);
    try {
      await updateSessionRequestStatus(requestId, status);
      setRequests(prev => prev.map(req =>
        req.id === requestId ? { ...req, status, updatedAt: Date.now() } : req
      ));
      setMessage({ type: 'success', text: `Request ${status} successfully` });
    } catch (error) {
      console.error('Error updating request status:', error);
      setMessage({ type: 'error', text: 'Failed to update request status' });
    } finally {
      setUpdating(null);
    }
  };

  const handleCreateSession = async (request: SessionRequest) => {
    setUpdating(request.id);
    try {
      // Create a session from the request
      const sessionData: Omit<Session, 'id' | 'createdAt' | 'updatedAt'> = {
        title: `${request.type}: ${request.topic}`,
        description: `Requested by ${request.userName} - ${request.additionalNotes || 'No additional notes'}`,
        tutor: 'TBD', // Admin will assign tutor
        type: request.type,
        date: request.preferredDate,
        startTime: request.preferredTime,
        endTime: calculateEndTime(request.preferredTime, request.duration),
        duration: request.duration,
        maxParticipants: request.type === 'Live Tutoring' ? 1 : 15,
        participants: [],
        location: 'Virtual - Zoom',
        meetingLink: '',
        status: 'upcoming',
        createdBy: 'admin' // This should be the current admin user ID
      };

      await createSession(sessionData);
      await updateSessionRequestStatus(request.id, 'scheduled');

      setRequests(prev => prev.map(req =>
        req.id === request.id ? { ...req, status: 'scheduled', updatedAt: Date.now() } : req
      ));
      setMessage({ type: 'success', text: 'Session created and request marked as scheduled' });
    } catch (error) {
      console.error('Error creating session:', error);
      setMessage({ type: 'error', text: 'Failed to create session' });
    } finally {
      setUpdating(null);
    }
  };

  const calculateEndTime = (startTime: string, durationMinutes: number): string => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + durationMinutes;
    const endHours = Math.floor(totalMinutes / 60) % 24;
    const endMinutes = totalMinutes % 60;
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'approved':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'scheduled':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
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

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="flex items-center justify-center">
          <RefreshCw className="size-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Session Requests</h1>
          <p className="text-muted-foreground">Manage user requests for tutoring sessions and study groups</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {message.text}
            <button
              onClick={() => setMessage(null)}
              className="float-right ml-4 font-bold"
            >
              ×
            </button>
          </div>
        )}

        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {requests.length} total requests
          </div>
          <button
            onClick={loadRequests}
            disabled={refreshing}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            <RefreshCw className={`size-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        <div className="space-y-4">
          {requests.map((request) => (
            <div
              key={request.id}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${getTypeColor(request.type)}`}>
                      {request.type}
                    </span>
                    <span className={`text-xs px-2.5 py-1 rounded-full border ${getStatusColor(request.status)}`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {request.subject}: {request.topic}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="size-4" />
                      <span>{request.userName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Mail className="size-4" />
                      <span>{request.userEmail}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="size-4" />
                      <span>Requested {formatDate(request.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{request.preferredDate}</p>
                    <p className="text-sm text-muted-foreground">Preferred Date</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{request.preferredTime}</p>
                    <p className="text-sm text-muted-foreground">Preferred Time</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{request.duration} minutes</p>
                    <p className="text-sm text-muted-foreground">Duration</p>
                  </div>
                </div>
              </div>

              {request.additionalNotes && (
                <div className="mb-4">
                  <div className="flex items-start gap-2">
                    <MessageSquare className="size-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground mb-1">Additional Notes</p>
                      <p className="text-muted-foreground">{request.additionalNotes}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                {request.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleCreateSession(request)}
                      disabled={updating === request.id}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                    >
                      {updating === request.id ? 'Creating...' : 'Create Session'}
                      <CheckCircle className="size-4" />
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(request.id, 'approved')}
                      disabled={updating === request.id}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                    >
                      {updating === request.id ? 'Approving...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(request.id, 'rejected')}
                      disabled={updating === request.id}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                    >
                      <XCircle className="size-4" />
                      Reject
                    </button>
                  </>
                )}

                {request.status === 'approved' && (
                  <button
                    onClick={() => handleCreateSession(request)}
                    disabled={updating === request.id}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                  >
                    {updating === request.id ? 'Creating...' : 'Create Session'}
                    <CheckCircle className="size-4" />
                  </button>
                )}

                {request.status === 'scheduled' && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="size-4" />
                    <span className="text-sm font-medium">Session Scheduled</span>
                  </div>
                )}

                {request.status === 'rejected' && (
                  <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="size-4" />
                    <span className="text-sm font-medium">Request Rejected</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="size-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No session requests</h3>
            <p className="text-muted-foreground">Session requests from users will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}