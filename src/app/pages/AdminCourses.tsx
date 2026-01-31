import { useState, useEffect } from 'react';
import { getAllCoursesWithRealStats } from '../../lib/courseService';
import { useAuth } from '../../contexts/AuthContext';
import { Database, RefreshCw, BookOpen, Users, CheckCircle } from 'lucide-react';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../../lib/firebase';

export default function AdminCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCourses = async () => {
    setRefreshing(true);
    try {
      const data = await getAllCoursesWithRealStats();
      setCourses(data);
    } catch (error) {
      console.error('Error loading courses:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const coursesRef = ref(database, 'courses');
    const unsubscribe = onValue(coursesRef, async () => {
      await loadCourses();
    });

    return () => {
      off(coursesRef);
    };
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-8">
        <div className="text-center">
          <RefreshCw className="size-8 mx-auto mb-4 animate-spin text-muted-foreground" />
          <p className="text-muted-foreground">Loading database info...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Database className="size-8 text-primary" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">Database Dashboard</h2>
              <p className="text-sm text-muted-foreground">View your Firebase Realtime Database status</p>
            </div>
          </div>
          <button
            onClick={loadCourses}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`size-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="size-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">{courses.length}</div>
                <div className="text-sm text-muted-foreground">Total Courses</div>
              </div>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="size-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {courses.reduce((sum, c) => sum + c.lessons.length, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Lessons</div>
              </div>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Users className="size-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {courses.reduce((sum, c) => sum + (c.enrolled || 0), 0).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Total Enrollments</div>
              </div>
            </div>
          </div>
        </div>

        {/* Courses List */}
        {courses.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground mb-3">Courses in Database</h3>
            {courses.map((course) => (
              <div key={course.id} className="bg-muted rounded-lg p-4 flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-foreground">{course.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {course.lessons.length} lessons • {course.level} • {course.category}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {course.enrolled?.toLocaleString() || 0} enrolled
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Database className="size-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">No courses in database</p>
            <p className="text-sm text-muted-foreground">
              Go to <a href="/admin/seed" className="text-primary hover:underline">/admin/seed</a> to populate the database
            </p>
          </div>
        )}
      </div>

      {/* User Info */}
      {user && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Current User</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email:</span>
              <span className="text-foreground">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">User ID:</span>
              <span className="text-foreground font-mono text-xs">{user.uid}</span>
            </div>
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/admin/resources"
            className="flex items-center gap-3 p-4 bg-muted rounded-lg hover:bg-accent transition-colors"
          >
            <Database className="size-6 text-primary" />
            <div>
              <div className="font-medium text-foreground">Manage Resources</div>
              <div className="text-sm text-muted-foreground">Add, edit, and delete study resources</div>
            </div>
          </a>
          <a
            href="/admin/seed-resources"
            className="flex items-center gap-3 p-4 bg-muted rounded-lg hover:bg-accent transition-colors"
          >
            <RefreshCw className="size-6 text-primary" />
            <div>
              <div className="font-medium text-foreground">Seed Resources</div>
              <div className="text-sm text-muted-foreground">Populate database with sample resources</div>
            </div>
          </a>
        </div>
      </div>    </div>
  );
}
