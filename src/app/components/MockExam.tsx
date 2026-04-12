import { useState, useEffect, useMemo } from 'react';
import { Clock, CheckCircle, XCircle, AlertCircle, Play, Pause, FileText } from 'lucide-react';
import MCQPractice from './MCQPractice';

interface MockExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  unit?: string;
}

interface MockExamProps {
  questions: MockExamQuestion[];
  title: string;
  duration: number; // in minutes
  onComplete?: (score: number, total: number, timeSpent: number) => void;
  onBack?: () => void;
}

export default function MockExam({ questions, title, duration, onComplete, onBack }: MockExamProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(duration * 60); // in seconds
  const [examComplete, setExamComplete] = useState(false);

  // Shuffle questions for randomization
  const shuffledQuestions = useMemo(() => {
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [questions]);

  useEffect(() => {
    if (!hasStarted || isPaused || examComplete) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setExamComplete(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasStarted, isPaused, examComplete]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setHasStarted(true);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleExamComplete = (score: number, total: number) => {
    setExamComplete(true);
    const timeSpent = (duration * 60) - timeRemaining;
    onComplete?.(score, total, timeSpent);
  };

  const getTimeColor = () => {
    const percentRemaining = (timeRemaining / (duration * 60)) * 100;
    if (percentRemaining <= 10) return 'text-red-600';
    if (percentRemaining <= 25) return 'text-yellow-600';
    return 'text-green-600';
  };

  if (!hasStarted) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center size-20 bg-primary/10 rounded-full mb-4">
              <FileText className="size-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-2 text-foreground">{title}</h2>
            <p className="text-muted-foreground">
              Full-length practice exam
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary mb-1">{questions.length}</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary mb-1">{duration}</div>
              <div className="text-sm text-muted-foreground">Minutes</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-primary mb-1">{Math.round(duration / questions.length * 10) / 10}</div>
              <div className="text-sm text-muted-foreground">Min/Question</div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Exam Instructions</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• You will have {duration} minutes to complete {questions.length} multiple choice questions</li>
                  <li>• The timer will start as soon as you begin</li>
                  <li>• You can pause the exam at any time</li>
                  <li>• All questions must be answered to complete the exam</li>
                  <li>• You can review and change your answers before submitting</li>
                  <li>• Try to simulate real exam conditions for the best practice</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleStart}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 text-lg font-semibold"
            >
              <Play className="size-5" />
              Start Exam
            </button>
            {onBack && (
              <button
                onClick={onBack}
                className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors"
              >
                Back
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Timer Bar */}
      <div className="fixed top-0 left-0 right-0 bg-card border-b border-border shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h3 className="font-semibold text-foreground">{title}</h3>
              <div className={`flex items-center gap-2 ${getTimeColor()} font-mono text-lg font-bold`}>
                <Clock className="size-5" />
                {formatTime(timeRemaining)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePause}
                className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
              >
                {isPaused ? (
                  <>
                    <Play className="size-4" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="size-4" />
                    Pause
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pause Overlay */}
      {isPaused && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-xl p-8 max-w-md text-center">
            <Pause className="size-12 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2 text-foreground">Exam Paused</h3>
            <p className="text-muted-foreground mb-6">
              Take your time. Click resume when you're ready to continue.
            </p>
            <button
              onClick={handlePause}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Resume Exam
            </button>
          </div>
        </div>
      )}

      {/* Exam Content */}
      <div className="pt-2">
        <MCQPractice
          questions={shuffledQuestions}
          title=""
          showAnswersImmediately={false}
          onComplete={handleExamComplete}
          onBack={onBack}
        />
      </div>
    </div>
  );
}
