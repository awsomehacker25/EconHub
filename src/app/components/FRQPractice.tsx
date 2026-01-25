import { useState } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, Lightbulb, CheckCircle, FileText } from 'lucide-react';

interface FRQQuestion {
  id: string;
  title: string;
  prompt: string;
  parts: {
    letter: string;
    question: string;
    points: number;
  }[];
  totalPoints: number;
  tips: string[];
  sampleAnswer: string;
  rubric: {
    part: string;
    criteria: string[];
  }[];
  unit?: string;
}

interface FRQPracticeProps {
  questions: FRQQuestion[];
  title: string;
  onBack?: () => void;
}

export default function FRQPractice({ questions, title, onBack }: FRQPracticeProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showTips, setShowTips] = useState(false);
  const [showSampleAnswer, setShowSampleAnswer] = useState(false);
  const [showRubric, setShowRubric] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});

  const question = questions[currentQuestion];

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setShowTips(false);
      setShowSampleAnswer(false);
      setShowRubric(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setShowTips(false);
      setShowSampleAnswer(false);
      setShowRubric(false);
    }
  };

  const handleAnswerChange = (value: string) => {
    setUserAnswers(prev => ({ ...prev, [currentQuestion]: value }));
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">{title}</h2>
          <span className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-foreground">{question.title}</h3>
          {question.unit && (
            <div className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
              {question.unit}
            </div>
          )}
        </div>

        <div className="mb-4 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="size-4 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground">Total Points: {question.totalPoints}</span>
          </div>
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">
            {question.prompt}
          </p>
        </div>

        {/* Question Parts */}
        <div className="space-y-4 mb-6">
          {question.parts.map((part) => (
            <div key={part.letter} className="border-l-4 border-primary pl-4">
              <div className="flex items-start gap-3">
                <span className="font-bold text-primary text-lg">{part.letter}.</span>
                <div className="flex-1">
                  <p className="text-foreground mb-1">{part.question}</p>
                  <span className="text-sm text-muted-foreground">({part.points} {part.points === 1 ? 'point' : 'points'})</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Answer Area */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-foreground mb-2">
            Your Answer:
          </label>
          <textarea
            value={userAnswers[currentQuestion] || ''}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Type your response here... Address each part (a, b, c, etc.) in your answer."
            className="w-full min-h-[300px] p-4 border border-border rounded-lg bg-background text-foreground resize-y focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-sm text-muted-foreground mt-2">
            💡 Tip: Write clearly and organize your answer by parts. Show your work for calculations.
          </p>
        </div>

        {/* Help Sections */}
        <div className="space-y-3">
          {/* Tips */}
          <div className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setShowTips(!showTips)}
              className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="size-5 text-yellow-600" />
                <span className="font-semibold text-foreground">View Tips & Strategies</span>
              </div>
              <ChevronRight className={`size-5 text-muted-foreground transition-transform ${showTips ? 'rotate-90' : ''}`} />
            </button>
            {showTips && (
              <div className="p-4 border-t border-border bg-yellow-50/50">
                <ul className="space-y-2">
                  {question.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span className="text-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Rubric */}
          <div className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setShowRubric(!showRubric)}
              className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="size-5 text-green-600" />
                <span className="font-semibold text-foreground">View Scoring Rubric</span>
              </div>
              <ChevronRight className={`size-5 text-muted-foreground transition-transform ${showRubric ? 'rotate-90' : ''}`} />
            </button>
            {showRubric && (
              <div className="p-4 border-t border-border bg-green-50/50">
                <div className="space-y-4">
                  {question.rubric.map((item, index) => (
                    <div key={index}>
                      <h5 className="font-semibold text-green-900 mb-2">Part {item.part}</h5>
                      <ul className="space-y-1 ml-4">
                        {item.criteria.map((criterion, cIndex) => (
                          <li key={cIndex} className="flex items-start gap-2 text-sm">
                            <span className="text-green-600">✓</span>
                            <span className="text-foreground">{criterion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sample Answer */}
          <div className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setShowSampleAnswer(!showSampleAnswer)}
              className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="size-5 text-blue-600" />
                <span className="font-semibold text-foreground">View Sample Answer</span>
              </div>
              <ChevronRight className={`size-5 text-muted-foreground transition-transform ${showSampleAnswer ? 'rotate-90' : ''}`} />
            </button>
            {showSampleAnswer && (
              <div className="p-4 border-t border-border bg-blue-50/50">
                <p className="text-sm text-blue-900 mb-3 font-medium">
                  Sample High-Scoring Response:
                </p>
                <div className="bg-white rounded p-4 border border-blue-200">
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {question.sampleAnswer}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <ChevronLeft className="size-4" />
          Previous
        </button>

        <div className="flex gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
            >
              Exit
            </button>
          )}
          
          <button
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            Next Question
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
