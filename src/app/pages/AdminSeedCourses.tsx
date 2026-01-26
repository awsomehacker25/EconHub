import { useState } from 'react';
import { seedCourses } from '../../lib/seedData';
import { Database, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

export default function AdminSeedCourses() {
  const [seeding, setSeeding] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSeed = async () => {
    setSeeding(true);
    setStatus('idle');
    setMessage('');

    try {
      await seedCourses();
      setStatus('success');
      setMessage('Database seeded successfully with all courses!');
    } catch (error: any) {
      setStatus('error');
      setMessage(error.message || 'Failed to seed database');
      console.error('Seeding error:', error);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Database className="size-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Seed Database</h2>
            <p className="text-sm text-muted-foreground">Initialize the database with course data</p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-muted-foreground mb-4">
            This will populate your Firebase Realtime Database with sample economics courses.
            Each course includes multiple lessons with content.
          </p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>Microeconomics (4 lessons)</li>
            <li>Macroeconomics (3 lessons)</li>
            <li>Econometrics (2 lessons)</li>
            <li>International Trade (2 lessons)</li>
            <li>Development Economics (2 lessons)</li>
            <li>Game Theory (2 lessons)</li>
            <li>Environmental Economics (2 lessons)</li>
            <li>Behavioral Economics (2 lessons)</li>
          </ul>
        </div>

        <button
          onClick={handleSeed}
          disabled={seeding}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {seeding ? (
            <>
              <RefreshCw className="size-5 animate-spin" />
              <span>Seeding Database...</span>
            </>
          ) : (
            <>
              <Database className="size-5" />
              <span>Seed Database</span>
            </>
          )}
        </button>

        {status !== 'idle' && (
          <div
            className={`mt-4 p-4 rounded-lg flex items-start gap-3 ${
              status === 'success'
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            {status === 'success' ? (
              <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
            )}
            <p className={status === 'success' ? 'text-green-900' : 'text-red-900'}>
              {message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
