import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { isAdminEmail } from '../lib/adminAuth';

interface AdminRouteProps {
  children: ReactNode;
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdminEmail(user.email)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="w-full max-w-2xl rounded-[32px] border border-white/70 bg-white/80 p-8 text-center shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
          <h2 className="mb-2 text-2xl font-bold text-slate-800">Unauthorized</h2>
          <p className="mb-6 text-sm text-slate-500">You must be an administrator to view this page.</p>
          <a
            href="/"
            className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            Return Home
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}