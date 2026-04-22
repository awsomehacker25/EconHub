import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, ChevronRight, ChevronLeft, RotateCcw, BookOpen, ChevronUp, ChevronDown } from 'lucide-react';

interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  unit?: string;
}

interface MCQPracticeProps {
  questions: MCQQuestion[];
  title: string;
  onComplete?: (score: number, total: number) => void;
  onBack?: () => void;
  showAnswersImmediately?: boolean;
}

export default function MCQPractice({ questions, title, onComplete, onBack, showAnswersImmediately = true }: MCQPracticeProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<{ [key: number]: number }>({});
  const [markedForReview, setMarkedForReview] = useState<Set<number>>(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const [navigatorExpanded, setNavigatorExpanded] = useState(false);

  const question = questions[currentQuestion];
  const isAnswered = currentQuestion in answeredQuestions;
  const isCorrect = isAnswered && answeredQuestions[currentQuestion] === question.correctAnswer;

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    setAnsweredQuestions(prev => ({ ...prev, [currentQuestion]: optionIndex }));
    if (showAnswersImmediately) {
      setShowExplanation(true);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else if (!isComplete) {
      setIsComplete(true);
      const score = Object.values(answeredQuestions).reduce((acc, answer, index) => {
        return acc + (answer === questions[index].correctAnswer ? 1 : 0);
      }, 0);
      onComplete?.(score, questions.length);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedAnswer(answeredQuestions[currentQuestion - 1] ?? null);
      setShowExplanation(currentQuestion - 1 in answeredQuestions);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnsweredQuestions({});
    setMarkedForReview(new Set());
    setIsComplete(false);
  };

  const toggleMarkForReview = () => {
    setMarkedForReview(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentQuestion)) {
        newSet.delete(currentQuestion);
      } else {
        newSet.add(currentQuestion);
      }
      return newSet;
    });
  };

  const jumpToQuestion = (questionIndex: number) => {
    setCurrentQuestion(questionIndex);
    setSelectedAnswer(answeredQuestions[questionIndex] ?? null);
    setShowExplanation(false);
  };

  const calculateScore = () => {
    return Object.values(answeredQuestions).reduce((acc, answer, index) => {
      return acc + (answer === questions[index].correctAnswer ? 1 : 0);
    }, 0);
  };

  const answeredCount = Object.keys(answeredQuestions).length;
  const progress = (answeredCount / questions.length) * 100;

  if (isComplete) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);

    if (!showAnswersImmediately) {
      // Show detailed results for mock exam
      return (
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-8 text-center mb-8">
            <div className={`inline-flex items-center justify-center size-24 rounded-full mb-6 ${
              percentage >= 70 ? 'bg-green-100' : percentage >= 50 ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              <span className={`text-4xl font-bold ${
                percentage >= 70 ? 'text-green-600' : percentage >= 50 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {percentage}%
              </span>
            </div>
            
            <h2 className="text-3xl font-bold mb-2 text-foreground">Mock Exam Complete!</h2>
            <p className="text-xl text-muted-foreground mb-8">
              You got {score} out of {questions.length} questions correct
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </div>
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-foreground">{questions.length}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-4">Question Review</h3>
            {questions.map((question, index) => {
              const userAnswer = answeredQuestions[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={index} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className={`flex items-center justify-center size-8 rounded-full flex-shrink-0 ${
                      isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {isCorrect ? <CheckCircle className="size-5" /> : <XCircle className="size-5" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-3 text-foreground">
                        Question {index + 1}: {question.question}
                      </h4>
                      
                      <div className="space-y-2 mb-4">
                        {question.options.map((option, optionIndex) => {
                          const isUserAnswer = userAnswer === optionIndex;
                          const isCorrectAnswer = optionIndex === question.correctAnswer;
                          
                          return (
                            <div key={optionIndex} className={`p-3 rounded-lg border-2 ${
                              isCorrectAnswer
                                ? 'border-green-500 bg-green-50'
                                : isUserAnswer && !isCorrect
                                ? 'border-red-500 bg-red-50'
                                : 'border-border bg-background'
                            }`}>
                              <div className="flex items-center gap-3">
                                <span className={`text-sm font-semibold px-2 py-1 rounded ${
                                  isCorrectAnswer
                                    ? 'bg-green-500 text-white'
                                    : isUserAnswer && !isCorrect
                                    ? 'bg-red-500 text-white'
                                    : 'bg-muted text-muted-foreground'
                                }`}>
                                  {String.fromCharCode(65 + optionIndex)}
                                </span>
                                <span className={`${
                                  isCorrectAnswer || (isUserAnswer && !isCorrect) ? 'font-medium' : ''
                                } text-foreground`}>
                                  {option}
                                </span>
                                {isCorrectAnswer && (
                                  <span className="text-green-600 text-sm font-medium ml-auto">Correct Answer</span>
                                )}
                                {isUserAnswer && !isCorrect && (
                                  <span className="text-red-600 text-sm font-medium ml-auto">Your Answer</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h5 className="font-semibold text-blue-900 mb-2">Explanation</h5>
                        <p className="text-blue-800 leading-relaxed">{question.explanation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 justify-center mt-8">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <RotateCcw className="size-4" />
              Take Another Exam
            </button>
            {onBack && (
              <button
                onClick={onBack}
                className="px-6 py-3 bg-card border border-border text-foreground rounded-lg hover:bg-accent transition-colors"
              >
                Back to Menu
              </button>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <div className={`inline-flex items-center justify-center size-24 rounded-full mb-6 ${
            percentage >= 70 ? 'bg-green-100' : percentage >= 50 ? 'bg-yellow-100' : 'bg-red-100'
          }`}>
            <span className={`text-4xl font-bold ${
              percentage >= 70 ? 'text-green-600' : percentage >= 50 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {percentage}%
            </span>
          </div>
          
          <h2 className="text-3xl font-bold mb-2 text-foreground">Quiz Complete!</h2>
          <p className="text-xl text-muted-foreground mb-8">
            You got {score} out of {questions.length} questions correct
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">{score}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="text-2xl font-bold text-foreground">{questions.length}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <RotateCcw className="size-4" />
              Try Again
            </button>
            {onBack && (
              <button
                onClick={onBack}
                className="px-6 py-3 bg-card border border-border text-foreground rounded-lg hover:bg-accent transition-colors"
              >
                Back to Menu
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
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
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <div className="flex items-center justify-between mt-2 text-sm text-muted-foreground">
          <span>
            Answered: {answeredCount}
            {!showAnswersImmediately && (
              <>
                {' '}
                | Marked: {markedForReview.size}
              </>
            )}
          </span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        {question.unit && (
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-4">
            {question.unit}
          </div>
        )}
        
        <h3 className="text-xl font-semibold mb-6 text-foreground leading-relaxed">
          {question.question}
        </h3>

        {!showAnswersImmediately && (
          <div className="flex justify-end mb-4">
            <button
              onClick={toggleMarkForReview}
              className={`px-3 py-1 text-sm rounded-lg border transition-colors ${
                markedForReview.has(currentQuestion)
                  ? 'border-orange-500 bg-orange-50 text-orange-700'
                  : 'border-border bg-background text-muted-foreground hover:border-orange-500'
              }`}
            >
              {markedForReview.has(currentQuestion) ? 'Marked for Review' : 'Mark for Review'}
            </button>
          </div>
        )}

        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === question.correctAnswer;
            const showCorrect = showAnswersImmediately && isAnswered && isCorrectOption;
            const showIncorrect = showAnswersImmediately && isAnswered && isSelected && !isCorrectOption;

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showAnswersImmediately && isAnswered}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  showCorrect
                    ? 'border-green-500 bg-green-50/50'
                    : showIncorrect
                    ? 'border-red-500 bg-red-50/50'
                    : isSelected
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:bg-accent'
                } ${showAnswersImmediately && isAnswered ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`flex items-center justify-center size-6 rounded-full border-2 ${
                      showCorrect
                        ? 'border-green-500 bg-green-500'
                        : showIncorrect
                        ? 'border-red-500 bg-red-500'
                        : isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}>
                      {showCorrect && <CheckCircle className="size-4 text-white" />}
                      {showIncorrect && <XCircle className="size-4 text-white" />}
                      {!showCorrect && !showIncorrect && (
                        <span className={`text-xs font-semibold ${isSelected ? 'text-white' : 'text-muted-foreground'}`}>
                          {String.fromCharCode(65 + index)}
                        </span>
                      )}
                    </div>
                    <span className={`${showCorrect || showIncorrect ? 'font-medium' : ''} text-foreground`}>
                      {option}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {showAnswersImmediately && showExplanation && (
        <div className={`bg-card border-2 rounded-xl p-6 mb-6 ${
          isCorrect ? 'border-green-500' : 'border-red-500'
        }`}>
          <div className="flex items-start gap-3 mb-3">
            {isCorrect ? (
              <CheckCircle className="size-6 text-green-600 flex-shrink-0" />
            ) : (
              <XCircle className="size-6 text-red-600 flex-shrink-0" />
            )}
            <div>
              <h4 className={`font-semibold mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </h4>
              <p className="text-foreground leading-relaxed">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}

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
            disabled={currentQuestion === questions.length - 1 && answeredCount < questions.length}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Collapsible Question Navigator - Only for mock exam */}
      {!showAnswersImmediately && (
        <div className="mt-3">
          <button
            onClick={() => setNavigatorExpanded(!navigatorExpanded)}
            className="w-full bg-card border border-border rounded-xl p-2 hover:bg-accent transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length} • Answered: {answeredCount} • Marked: {markedForReview.size}
              </span>
              {navigatorExpanded ? (
                <ChevronUp className="size-3 text-muted-foreground" />
              ) : (
                <ChevronDown className="size-3 text-muted-foreground" />
              )}
            </div>
          </button>
          
          {navigatorExpanded && (
            <div className="bg-card border-x border-b border-border rounded-b-xl p-2">
              <div className="grid grid-cols-12 gap-0.5 mb-1">
                {questions.map((_, index) => {
                  const isAnswered = index in answeredQuestions;
                  const isMarked = markedForReview.has(index);
                  const isCurrent = index === currentQuestion;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        jumpToQuestion(index);
                        setNavigatorExpanded(false); // Close after jumping
                      }}
                      className={`aspect-[2/1] text-xs font-semibold rounded border transition-all ${
                        isCurrent
                          ? 'border-primary bg-primary text-primary-foreground'
                          : isAnswered && isMarked
                          ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                          : isAnswered
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : isMarked
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-border bg-background hover:border-primary/50 text-muted-foreground'
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <div className="size-2 bg-green-500 rounded"></div>
                  Answered
                </span>
                <span className="flex items-center gap-1">
                  <div className="size-2 bg-orange-500 rounded"></div>
                  Marked
                </span>
                <span className="flex items-center gap-1">
                  <div className="size-2 bg-yellow-500 rounded"></div>
                  Both
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
