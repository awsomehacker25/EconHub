import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Alert, AlertDescription } from '../components/ui/alert';
import { GraduationCap, Mail, Lock, ArrowLeft, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  
  const { login, signup, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();

  const getErrorMessage = (errorCode: string): string => {
    const errorMessages: Record<string, string> = {
      'auth/invalid-email': 'Please enter a valid email address',
      'auth/user-disabled': 'This account has been disabled',
      'auth/user-not-found': 'No account found with this email',
      'auth/wrong-password': 'Incorrect password. Please try again',
      'auth/email-already-in-use': 'An account with this email already exists',
      'auth/weak-password': 'Password should be at least 6 characters',
      'auth/too-many-requests': 'Too many attempts. Please try again later',
      'auth/network-request-failed': 'Network error. Check your connection',
      'auth/popup-closed-by-user': 'Sign-in cancelled. Please try again',
      'auth/invalid-credential': 'Invalid email or password',
      'auth/operation-not-allowed': 'This sign-in method is not enabled',
    };
    return errorMessages[errorCode] || 'An unexpected error occurred. Please try again';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (resetMode) {
        await resetPassword(email);
        setResetSuccess(true);
        setError('');
      } else if (isSignUp) {
        await signup(email, password);
        navigate('/');
      } else {
        await login(email, password);
        navigate('/');
      }
    } catch (err: any) {
      setError(getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/');
    } catch (err: any) {
      setError(getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setResetMode(false);
    setResetSuccess(false);
    setEmail('');
    setPassword('');
  };

  const toggleResetMode = () => {
    setResetMode(!resetMode);
    setError('');
    setResetSuccess(false);
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Branding/Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 p-12 flex-col justify-between text-white">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-white text-blue-600 p-3 rounded-xl">
              <GraduationCap className="size-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">EconHub</h1>
              <p className="text-blue-200 text-sm">Student Learning Center</p>
            </div>
          </div>
          
          <div className="space-y-8 mt-16">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Master Economics at Your Own Pace
              </h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                Join thousands of students learning economics through interactive courses, 
                comprehensive resources, and a supportive community.
              </p>
            </div>
            
            <div className="grid gap-4 mt-12">
              <div className="flex items-start gap-3">
                <div className="bg-blue-500/30 p-2 rounded-lg mt-1">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Interactive Learning</h3>
                  <p className="text-blue-200 text-sm">Engage with dynamic content and real-world examples</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-blue-500/30 p-2 rounded-lg mt-1">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Track Your Progress</h3>
                  <p className="text-blue-200 text-sm">Monitor your achievements and course completion</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-blue-500/30 p-2 rounded-lg mt-1">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Community Support</h3>
                  <p className="text-blue-200 text-sm">Connect with peers and learn together</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-blue-200 text-sm">
          © 2026 EconHub. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="bg-blue-600 text-white p-3 rounded-xl">
              <GraduationCap className="size-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">EconHub</h1>
              <p className="text-muted-foreground text-sm">Student Learning Center</p>
            </div>
          </div>

          {/* Back Button for Reset Mode */}
          {resetMode && (
            <button
              onClick={toggleResetMode}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
              disabled={loading}
            >
              <ArrowLeft className="size-4" />
              <span className="text-sm">Back to sign in</span>
            </button>
          )}

          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {resetMode ? 'Reset Your Password' : isSignUp ? 'Create Your Account' : 'Welcome Back'}
              </h2>
              <p className="text-muted-foreground text-sm">
                {resetMode 
                  ? "We'll send you a password reset link via email"
                  : isSignUp 
                  ? 'Start your economics learning journey today' 
                  : 'Sign in to continue your learning'}
              </p>
            </div>

            {/* Success Message */}
            {resetSuccess && (
              <Alert className="mb-6 border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-900">
                <CheckCircle2 className="size-4 text-green-600 dark:text-green-400" />
                <AlertDescription className="text-green-800 dark:text-green-200">
                  Password reset email sent! Check your inbox and spam folder.
                </AlertDescription>
              </Alert>
            )}

            {/* Error Message */}
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="size-4" />
                <AlertDescription className="font-medium">{error}</AlertDescription>
              </Alert>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                    className="pl-10 h-11"
                  />
                </div>
              </div>

              {!resetMode && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-foreground font-medium">
                      Password
                    </Label>
                    {!isSignUp && (
                      <button
                        type="button"
                        onClick={toggleResetMode}
                        className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                        disabled={loading}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={loading}
                      minLength={6}
                      className="pl-10 h-11"
                    />
                  </div>
                  {isSignUp && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Must be at least 6 characters long
                    </p>
                  )}
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium text-base"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    {resetMode ? 'Sending...' : isSignUp ? 'Creating account...' : 'Signing in...'}
                  </>
                ) : (
                  resetMode ? 'Send Reset Link' : isSignUp ? 'Create Account' : 'Sign In'
                )}
              </Button>
            </form>
            
            {!resetMode && (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>
                
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full h-11 font-medium" 
                  onClick={handleGoogleLogin}
                  disabled={loading}
                >
                  <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Continue with Google
                </Button>
                
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button
                      type="button"
                      onClick={toggleMode}
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold"
                      disabled={loading}
                    >
                      {isSignUp ? 'Sign in' : 'Sign up'}
                    </button>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
