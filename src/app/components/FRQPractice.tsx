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

// Utility function to parse and render markdown tables
const renderFormattedText = (text: string) => {
  const parts = text.split('\n\n');
  return parts.map((part, index) => {
    // Check if this part is a markdown table
    if (part.includes('|') && part.includes('---')) {
      const lines = part.trim().split('\n');
      if (lines.length >= 3) {
        const headers = lines[0].split('|').map(cell => cell.trim()).filter(cell => cell);
        const separator = lines[1];
        const dataRows = lines.slice(2).map(row =>
          row.split('|').map(cell => cell.trim()).filter(cell => cell)
        );

        // Check if this is a payoff matrix (contains commas in data cells AND has "Firm" in headers)
        const isPayoffMatrix = dataRows.some(row =>
          row.some(cell => cell.includes(','))
        ) && headers.some(header => header.toLowerCase().includes('firm'));

        return (
          <div key={index} className="my-4 overflow-x-auto">
            <table className="min-w-full border-collapse border border-border bg-card shadow-sm">
              <thead>
                <tr>
                  {headers.map((header, i) => (
                    <th key={i} className="border border-border px-4 py-3 bg-primary/5 text-left font-semibold text-foreground">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-background' : 'bg-muted/20'}>
                    {row.map((cell, cellIndex) => {
                      let displayCell = cell;
                      if (isPayoffMatrix && cell.includes(',')) {
                        // Format payoff matrix cells nicely
                        const [payoff1, payoff2] = cell.split(',');
                        displayCell = `(${payoff1.trim()}, ${payoff2.trim()})`;
                      }
                      return (
                        <td key={cellIndex} className={`border border-border px-4 py-3 text-foreground text-center ${cellIndex === 0 ? 'font-medium bg-muted/30' : ''}`}>
                          {displayCell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            {isPayoffMatrix && (
              <p className="text-xs text-muted-foreground mt-2 italic">
                Format: (Firm A payoff, Firm B payoff) in millions of dollars
              </p>
            )}
          </div>
        );
      }
    }

    // Check for simple tables (payoff matrices)
    if (part.includes('|') && !part.includes('---')) {
      const lines = part.trim().split('\n');
      if (lines.length >= 2) {
        return (
          <div key={index} className="my-4 overflow-x-auto">
            <table className="min-w-full border-collapse border border-border bg-card shadow-sm">
              <tbody>
                {lines.map((line, lineIndex) => {
                  const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
                  return (
                    <tr key={lineIndex} className={lineIndex === 0 ? 'bg-primary/5' : lineIndex % 2 === 0 ? 'bg-background' : 'bg-muted/20'}>
                      {cells.map((cell, cellIndex) => {
                        let displayCell = cell;
                        // Check if this is a payoff matrix (has "Firm" in first row/column)
                        const isPayoffMatrix = cells.some(c => c.toLowerCase().includes('firm')) ||
                                               (lineIndex === 0 && cells.some(c => c.toLowerCase().includes('firm')));
                        if (isPayoffMatrix && cell.includes(',')) {
                          const [payoff1, payoff2] = cell.split(',');
                          displayCell = `(${payoff1.trim()}, ${payoff2.trim()})`;
                        }
                        return (
                          <td key={cellIndex} className={`border border-border px-4 py-3 text-foreground text-center ${lineIndex === 0 || cellIndex === 0 ? 'font-medium bg-muted/30' : ''}`}>
                            {displayCell}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      }
    }

    // Regular text
    return (
      <p key={index} className="mb-4 text-foreground leading-relaxed">
        {part}
      </p>
    );
  });
};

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
          <div className="text-foreground leading-relaxed">
            {renderFormattedText(question.prompt)}
          </div>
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
                  <div className="text-foreground leading-relaxed">
                    {renderFormattedText(question.sampleAnswer)}
                  </div>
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
