import { useState } from 'react';
import { seedSessions } from '../../lib/seedSessions';
import { Calendar, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

export default function AdminSeedSessions() {
  const [seeding, setSeeding] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSeed = async () => {
    setSeeding(true);
    setStatus('idle');
    setMessage('');

    try {
      await seedSessions();
      setStatus('success');
      setMessage('Database seeded successfully with sample sessions!');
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
          <Calendar className="size-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Seed Sessions</h2>
            <p className="text-sm text-muted-foreground">Initialize the database with sample study sessions</p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-muted-foreground mb-4">
            This will populate your Firebase Realtime Database with sample economics study sessions.
            Each session includes scheduling details, participant limits, and meeting links.
          </p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>Microeconomics Live Tutoring (Today)</li>
            <li>Macro Study Group (Today)</li>
            <li>Econometrics Office Hours (Tomorrow)</li>
            <li>International Trade Discussion (Tomorrow)</li>
            <li>Game Theory Workshop (5 days from now)</li>
            <li>Macro Exam Prep Session (6 days from now)</li>
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {seeding ? (
              <RefreshCw className="size-4 animate-spin" />
            ) : (
              <Calendar className="size-4" />
            )}
            {seeding ? 'Seeding...' : 'Seed Sessions'}
          </button>

          {status !== 'idle' && (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
              status === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {status === 'success' ? (
                <CheckCircle className="size-4" />
              ) : (
                <AlertCircle className="size-4" />
              )}
              <span className="text-sm">{message}</span>
            </div>
          )}
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="text-sm font-medium text-foreground mb-2">Note:</h4>
          <p className="text-sm text-muted-foreground">
            Session dates are calculated relative to today. You can modify the dates in the seed data
            or add new sessions through the admin panel after seeding.
          </p>
        </div>
      </div>
    </div>
  );
}