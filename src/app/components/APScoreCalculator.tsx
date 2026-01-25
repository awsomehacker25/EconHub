import { useState } from 'react';
import { Calculator, Info, TrendingUp } from 'lucide-react';

interface APScoreCalculatorProps {
  examType: 'macro' | 'micro';
  onBack?: () => void;
}

export default function APScoreCalculator({ examType, onBack }: APScoreCalculatorProps) {
  const [mcqCorrect, setMcqCorrect] = useState<number>(0);
  const [frqScores, setFrqScores] = useState<number[]>([0, 0, 0]);
  
  // AP Macroeconomics and Microeconomics scoring (2024)
  // MCQ: 60 questions, 66.7% weight
  // FRQ: 3 questions, 33.3% weight (typically 10, 5, 5 points each)

  const mcqTotal = 60;
  const frqPointsTotal = [10, 5, 5];
  
  const calculateCompositeScore = () => {
    // MCQ: 60 questions worth 60 points (66.7% of 90)
    const mcqRawScore = mcqCorrect * (60 / 60); // 1.0 points per question
    
    // FRQ: 20 total points worth 30 points (33.3% of 90)
    const frqTotalScore = frqScores.reduce((sum, score) => sum + score, 0);
    const frqRawScore = frqTotalScore * (30 / 20); // 1.5 multiplier
    
    // Composite score out of 90
    return Math.round(mcqRawScore + frqRawScore);
  };

  const getAPScore = (composite: number) => {
    // Score ranges where 73/90 = 5
    if (composite >= 73) return 5;
    if (composite >= 61) return 4;
    if (composite >= 48) return 3;
    if (composite >= 36) return 2;
    return 1;
  };

  const getScoreColor = (score: number) => {
    if (score === 5) return 'text-green-600 bg-green-100 border-green-300';
    if (score === 4) return 'text-blue-600 bg-blue-100 border-blue-300';
    if (score === 3) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
    if (score === 2) return 'text-orange-600 bg-orange-100 border-orange-300';
    return 'text-red-600 bg-red-100 border-red-300';
  };

  const getScoreLabel = (score: number) => {
    if (score === 5) return 'Extremely Well Qualified';
    if (score === 4) return 'Well Qualified';
    if (score === 3) return 'Qualified';
    if (score === 2) return 'Possibly Qualified';
    return 'No Recommendation';
  };

  const compositeScore = calculateCompositeScore();
  const apScore = getAPScore(compositeScore);
  const maxComposite = 90;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1">
              AP {examType === 'macro' ? 'Macroeconomics' : 'Microeconomics'} Score Calculator
            </h2>
            <p className="text-muted-foreground">
              Calculate your estimated AP exam score based on your performance
            </p>
          </div>
          <Calculator className="size-10 text-primary" />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Info className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-semibold mb-1">How to use this calculator:</p>
              <ul className="space-y-1 ml-4">
                <li>• Enter the number of multiple choice questions you answered correctly (out of {mcqTotal})</li>
                <li>• Enter your raw points for each Free Response Question</li>
                <li>• Your estimated AP score will be calculated automatically</li>
                <li>• Note: Actual score ranges may vary slightly by year</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Multiple Choice Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">
            Section I: Multiple Choice (66.7% of score)
          </h3>
          <div className="bg-background border border-border rounded-lg p-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Number of Correct Answers (out of {mcqTotal})
            </label>
            <input
              type="number"
              min="0"
              max={mcqTotal}
              value={mcqCorrect}
              onChange={(e) => {
                const value = e.target.value === '' ? 0 : parseInt(e.target.value) || 0;
                setMcqCorrect(Math.min(mcqTotal, Math.max(0, value)));
              }}
              onBlur={(e) => {
                const value = e.target.value === '' ? 0 : parseInt(e.target.value) || 0;
                setMcqCorrect(Math.min(mcqTotal, Math.max(0, value)));
              }}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {mcqCorrect} / {mcqTotal} correct ({Math.round((mcqCorrect / mcqTotal) * 100)}%)
              </span>
              <span className="text-muted-foreground">
                Raw Score: {(mcqCorrect * (60 / 60)).toFixed(1)} / 60
              </span>
            </div>
            
            {/* MCQ Slider */}
            <input
              type="range"
              min="0"
              max={mcqTotal}
              value={mcqCorrect}
              onChange={(e) => setMcqCorrect(parseInt(e.target.value))}
              className="w-full mt-2"
            />
          </div>
        </div>

        {/* Free Response Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">
            Section II: Free Response (33.3% of score)
          </h3>
          <div className="space-y-4">
            {frqScores.map((score, index) => (
              <div key={index} className="bg-background border border-border rounded-lg p-4">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Question {index + 1} (out of {frqPointsTotal[index]} points)
                </label>
                <input
                  type="number"
                  min="0"
                  max={frqPointsTotal[index]}
                  value={score}
                  onChange={(e) => {
                    const value = e.target.value === '' ? 0 : parseFloat(e.target.value) || 0;
                    const newScores = [...frqScores];
                    newScores[index] = Math.min(frqPointsTotal[index], Math.max(0, value));
                    setFrqScores(newScores);
                  }}
                  onBlur={(e) => {
                    const value = e.target.value === '' ? 0 : parseFloat(e.target.value) || 0;
                    const newScores = [...frqScores];
                    newScores[index] = Math.min(frqPointsTotal[index], Math.max(0, value));
                    setFrqScores(newScores);
                  }}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div className="mt-2 text-sm text-muted-foreground">
                  {score} / {frqPointsTotal[index]} points ({Math.round((score / frqPointsTotal[index]) * 100)}%)
                </div>
                
                {/* FRQ Slider */}
                <input
                  type="range"
                  min="0"
                  max={frqPointsTotal[index]}
                  step="0.5"
                  value={score}
                  onChange={(e) => {
                    const newScores = [...frqScores];
                    newScores[index] = parseFloat(e.target.value);
                    setFrqScores(newScores);
                  }}
                  className="w-full mt-2"
                />
              </div>
            ))}
            <div className="text-sm text-muted-foreground text-right">
              Total FRQ Raw Score: {(frqScores.reduce((sum, s) => sum + s, 0) * (30 / 20)).toFixed(1)} / 30
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary rounded-xl p-6">
          <div className="text-center mb-6">
            <div className="text-sm text-muted-foreground mb-2">Composite Score</div>
            <div className="text-4xl font-bold text-foreground mb-1">
              {compositeScore} / {maxComposite}
            </div>
            <div className="text-sm text-muted-foreground">
              ({Math.round((compositeScore / maxComposite) * 100)}%)
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-2">Estimated AP Score</div>
              <div className={`inline-flex items-center justify-center size-24 rounded-full border-4 ${getScoreColor(apScore)}`}>
                <span className="text-5xl font-bold">{apScore}</span>
              </div>
              <div className="mt-2 text-sm font-medium text-foreground">
                {getScoreLabel(apScore)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2 mb-4">
            {[5, 4, 3, 2, 1].map((score) => {
              const range = score === 5 ? '73-90' : score === 4 ? '61-72' : score === 3 ? '48-60' : score === 2 ? '36-47' : '0-35';
              
              return (
                <div
                  key={score}
                  className={`text-center p-3 rounded-lg border-2 ${
                    score === apScore ? getScoreColor(score) : 'bg-muted border-border'
                  }`}
                >
                  <div className="text-2xl font-bold">{score}</div>
                  <div className="text-xs mt-1">{range}</div>
                </div>
              );
            })}
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <TrendingUp className="inline size-4 mr-1" />
            Score ranges are approximate and may vary by exam administration
          </div>
        </div>
      </div>

      {onBack && (
        <div className="text-center">
          <button
            onClick={onBack}
            className="px-6 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
          >
            Back to Menu
          </button>
        </div>
      )}
    </div>
  );
}
