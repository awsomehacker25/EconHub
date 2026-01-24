import React, { useState, useEffect } from 'react';
import { Quiz as QuizType, QuizQuestion } from '../../lib/types';
import { CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface QuizProps {
  quiz: QuizType;
  onComplete: (score: number, totalQuestions: number) => void;
  onReset?: () => void;
}

export default function Quiz({ quiz, onComplete, onReset }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

  useEffect(() => {
    // Reset state when quiz changes
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizCompleted(false);
  }, [quiz.id]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newSelectedAnswers = [...selectedAnswers];
    newSelectedAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newSelectedAnswers);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // Calculate score
      const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
        return count + (answer === quiz.questions[index].correctAnswer ? 1 : 0);
      }, 0);

      setQuizCompleted(true);
      onComplete(correctAnswers, quiz.questions.length);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleShowResults = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setQuizCompleted(false);
    if (onReset) {
      onReset();
    }
  };

  const isAnswered = selectedAnswers[currentQuestionIndex] !== undefined;
  const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
    return count + (answer === quiz.questions[index].correctAnswer ? 1 : 0);
  }, 0);

  if (quizCompleted && !showResults) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 text-center">
        <div className="mb-4">
          <CheckCircle className="size-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Quiz Completed!</h3>
          <p className="text-muted-foreground mb-4">
            You scored {correctAnswers} out of {quiz.questions.length} questions correctly.
          </p>
          <div className="text-2xl font-bold text-foreground mb-4">
            {Math.round((correctAnswers / quiz.questions.length) * 100)}%
          </div>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleShowResults}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Review Answers
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-accent transition-colors"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Quiz Review</h3>
          <button
            onClick={handleReset}
            className="px-3 py-1 bg-muted text-muted-foreground rounded hover:bg-accent transition-colors text-sm"
          >
            <RotateCcw className="size-4 inline mr-1" />
            Retake
          </button>
        </div>

        <div className="space-y-6">
          {quiz.questions.map((question, index) => {
            const userAnswer = selectedAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div key={question.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  {isCorrect ? (
                    <CheckCircle className="size-5 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="size-5 text-red-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-medium mb-2">Question {index + 1}: {question.question}</h4>
                    <div className="space-y-1">
                      {question.options.map((option, optionIndex) => {
                        let optionClass = "p-2 rounded text-sm ";
                        if (optionIndex === question.correctAnswer) {
                          optionClass += "bg-green-50 text-green-700 border border-green-200";
                        } else if (optionIndex === userAnswer && !isCorrect) {
                          optionClass += "bg-red-50 text-red-700 border border-red-200";
                        } else {
                          optionClass += "bg-muted text-muted-foreground";
                        }

                        return (
                          <div key={optionIndex} className={optionClass}>
                            {option}
                            {optionIndex === question.correctAnswer && (
                              <span className="ml-2 text-green-600 font-medium">(Correct)</span>
                            )}
                            {optionIndex === userAnswer && !isCorrect && (
                              <span className="ml-2 text-red-600 font-medium">(Your answer)</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
                      <strong>Explanation:</strong> {question.explanation}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{quiz.title}</h3>
          <span className="text-sm text-muted-foreground">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 mb-4">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-base font-medium mb-4">{currentQuestion.question}</h4>
        <div className="space-y-2">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestionIndex] === index;
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-border hover:bg-accent'
                }`}
              >
                <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLastQuestion ? 'Complete Quiz' : 'Next'}
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}