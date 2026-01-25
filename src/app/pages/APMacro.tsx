import { useState } from 'react';
import { BookOpen, ClipboardCheck, FileText, Calculator, Star, Eye, Brain, Play, Pencil, ArrowLeft } from 'lucide-react';
import { Header } from '../components/Header';
import MCQPractice from '../components/MCQPractice';
import FRQPractice from '../components/FRQPractice';
import MockExam from '../components/MockExam';
import APScoreCalculator from '../components/APScoreCalculator';
import Flashcards from '../components/Flashcards';
import StudyGuide from '../components/StudyGuide';
import CramSheet from '../components/CramSheet';
import { macroMCQQuestions } from '../../lib/macroMCQData';
import { macroFRQQuestions } from '../../lib/macroFRQData';
import { macroFlashcards, macroCramSheets, macroStudyGuides } from '../../lib/macroStudyData';
import { macroMockExamQuestions } from '../../lib/macroMockExamData';

type ViewMode = 'menu' | 'mcq' | 'frq' | 'mock' | 'calculator' | 'cram-sheet' | 'flashcards' | 'study-guide' | 'unit-study' | 'unit-flashcards';

export default function APMacro() {
  const [viewMode, setViewMode] = useState<ViewMode>('menu');
  const [selectedCramSheet, setSelectedCramSheet] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [selectedUnitForStudy, setSelectedUnitForStudy] = useState<number | null>(null);
  const [selectedUnitForMCQ, setSelectedUnitForMCQ] = useState<number | null>(null);

  const quickActions = [
    {
      icon: <ClipboardCheck className="size-8 text-blue-600" />,
      title: 'Multiple Choice Practice',
      subtitle: '120 questions (20 per unit)',
      color: 'bg-blue-50 border-blue-200',
      action: () => {
        setSelectedUnitForMCQ(null);
        setViewMode('mcq');
      }
    },
    {
      icon: <Pencil className="size-8 text-indigo-600" />,
      title: 'Free Response Practice',
      subtitle: 'FRQ questions with tips',
      color: 'bg-indigo-50 border-indigo-200',
      action: () => setViewMode('frq')
    },
    {
      icon: <FileText className="size-8 text-sky-600" />,
      title: 'Mock Exam',
      subtitle: 'Full macroeconomics test',
      color: 'bg-sky-50 border-sky-200',
      action: () => setViewMode('mock')
    },
    {
      icon: <Calculator className="size-8 text-cyan-600" />,
      title: 'AP Score Calculator',
      subtitle: 'Calculate your AP score',
      color: 'bg-cyan-50 border-cyan-200',
      action: () => setViewMode('calculator')
    },
  ];

  const cramSheets = [
    {
      title: 'Fiscal and Monetary Policy Charts',
      rating: 5.0,
      reviews: 1350,
      studiedBy: 'Studied by 6.2k people',
      icon: '💰',
      id: 'fiscal-monetary-charts'
    },
    {
      title: 'AP Macro Formula Sheet (FIF)',
      rating: 5.0,
      reviews: 1120,
      studiedBy: 'Studied by 5.1k people',
      icon: '📐',
      id: 'formulas'
    },
    {
      title: 'Key Graphs for AP Macroeconomics (FIF)',
      rating: 4.9,
      reviews: 945,
      studiedBy: 'Studied by 4.3k people',
      icon: '📊',
      id: 'key-graphs'
    },
  ];

  const studyGuides = [
    {
      title: 'AP Macroeconomics Ultimate Guide',
      rating: 4.9,
      pages: 192,
      studiedBy: 'Studied by 9.8k people',
    },
  ];

  const units = [
    { number: 1, title: 'Basic Economic Concepts' },
    { number: 2, title: 'Economic Indicators and Business Cycle' },
    { number: 3, title: 'National Income and Price Determination' },
    { number: 4, title: 'Financial Sector' },
    { number: 5, title: 'Stabilization Policies' },
    { number: 6, title: 'Open Economy - International Trade and Finance' },
  ];

  // Render different views based on viewMode
  if (viewMode === 'mcq') {
    const baseQuestions = selectedUnitForMCQ 
      ? macroMCQQuestions.filter(q => q.unit?.includes(`Unit ${selectedUnitForMCQ}`))
      : macroMCQQuestions;
    
    // Randomize questions for overall practice, keep unit practice in order
    const filteredQuestions = selectedUnitForMCQ 
      ? baseQuestions 
      : [...baseQuestions].sort(() => Math.random() - 0.5);
    
    const mcqTitle = selectedUnitForMCQ 
      ? `Unit ${selectedUnitForMCQ} MCQ Practice`
      : "AP Macroeconomics MCQ Practice";

    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MCQPractice
            questions={filteredQuestions}
            title={mcqTitle}
            onBack={() => {
              setSelectedUnitForMCQ(null);
              setViewMode('menu');
            }}
          />
        </main>
      </div>
    );
  }

  if (viewMode === 'frq') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <FRQPractice
            questions={macroFRQQuestions}
            title="AP Macroeconomics FRQ Practice"
            onBack={() => setViewMode('menu')}
          />
        </main>
      </div>
    );
  }

  if (viewMode === 'mock') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MockExam
            questions={macroMockExamQuestions}
            title="AP Macroeconomics Mock Exam"
            duration={70} // 70 minutes
            onBack={() => setViewMode('menu')}
          />
        </main>
      </div>
    );
  }

  if (viewMode === 'calculator') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <APScoreCalculator
            examType="macro"
            onBack={() => setViewMode('menu')}
          />
        </main>
      </div>
    );
  }

  if (viewMode === 'cram-sheet' && selectedCramSheet) {
    const cramSheetData = macroCramSheets[selectedCramSheet as keyof typeof macroCramSheets];
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CramSheet
            title={cramSheetData.title}
            content={cramSheetData.content}
            onBack={() => {
              setViewMode('menu');
              setSelectedCramSheet(null);
            }}
          />
        </main>
      </div>
    );
  }

  if (viewMode === 'flashcards' && selectedCramSheet) {
    if (selectedCramSheet === 'ultimate') {
      // Handle ultimate guide flashcards
      return (
        <div className="min-h-screen bg-background">
          <Header />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Flashcards
              cards={macroFlashcards.ultimateGuide.cards}
              title="Ultimate Study Guide - Flashcards"
              onBack={() => {
                setViewMode('menu');
                setSelectedCramSheet(null);
              }}
            />
          </main>
        </div>
      );
    }
    
    const flashcardSet = macroFlashcards.cramSheets.find(cs => cs.id === selectedCramSheet);
    if (flashcardSet) {
      return (
        <div className="min-h-screen bg-background">
          <Header />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 lg:px-8 py-8">
            <Flashcards
              cards={flashcardSet.cards}
              title={flashcardSet.title}
              onBack={() => {
                setViewMode('menu');
                setSelectedCramSheet(null);
              }}
            />
          </main>
        </div>
      );
    }
  }

  if (viewMode === 'study-guide') {
    if (selectedUnitForStudy !== null) {
      // Show specific unit study guide
      const unitSection = macroStudyGuides.ultimate.sections.find(
        section => section.title.includes(`Unit ${selectedUnitForStudy}`)
      );
      return (
        <div className="min-h-screen bg-background">
          <Header />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <StudyGuide
              title={`Unit ${selectedUnitForStudy} Study Guide`}
              description={`Comprehensive study guide for Unit ${selectedUnitForStudy}`}
              sections={unitSection ? [unitSection] : []}
              onBack={() => {
                setViewMode('menu');
                setSelectedUnitForStudy(null);
              }}
            />
          </main>
        </div>
      );
    } else {
      // Show ultimate study guide
      return (
        <div className="min-h-screen bg-background">
          <Header />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <StudyGuide
              title={macroStudyGuides.ultimate.title}
              description={macroStudyGuides.ultimate.description}
              sections={macroStudyGuides.ultimate.sections}
              onBack={() => setViewMode('menu')}
            />
          </main>
        </div>
      );
    }
  }

  if (viewMode === 'unit-flashcards' && selectedUnit !== null) {
    const unitKey = `unit${selectedUnit}` as keyof typeof macroFlashcards.unitFlashcards;
    const flashcards = macroFlashcards.unitFlashcards[unitKey];
    const unit = units.find(u => u.number === selectedUnit);
    
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Flashcards
            cards={flashcards}
            title={`Unit ${selectedUnit}: ${unit?.title} - Flashcards`}
            onBack={() => {
              setViewMode('menu');
              setSelectedUnit(null);
            }}
          />
        </main>
      </div>
    );
  }

  // Main menu view
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8 pb-12">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="text-4xl">🌍</div>
            <h1 className="text-3xl text-foreground">AP Macroeconomics</h1>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`${action.color} border rounded-xl p-6 hover:shadow-lg transition-all text-left`}
              >
                <div className="mb-3">{action.icon}</div>
                <h3 className="mb-1 text-gray-900">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.subtitle}</p>
              </button>
            ))}
          </div>

          {/* Cram Sheets */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-2xl mb-6 text-foreground">Cram Sheets</h2>
            <div className="space-y-4">
              {cramSheets.map((sheet, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border hover:bg-accent/20 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-2xl">{sheet.icon}</div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-foreground">{sheet.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="size-4 fill-yellow-400 text-yellow-400" />
                          {sheet.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="size-4" />
                          {sheet.reviews}
                        </span>
                        <span>• {sheet.studiedBy}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        setSelectedCramSheet(sheet.id);
                        setViewMode('cram-sheet');
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center gap-2"
                    >
                      <BookOpen className="size-4" />
                      View notes
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedCramSheet(sheet.id);
                        setViewMode('flashcards');
                      }}
                      className="px-4 py-2 bg-card border border-border text-foreground rounded-lg hover:bg-accent transition-colors text-sm flex items-center gap-2"
                    >
                      <Brain className="size-4" />
                      View flashcards
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ultimate Study Guide */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-2xl mb-6 text-foreground">Ultimate Study Guide</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Learn Section */}
              <div>
                <h3 className="mb-4 text-foreground">Learn</h3>
                <div className="space-y-3">
                  {studyGuides.map((guide, index) => (
                    <button
                      key={index}
                      onClick={() => setViewMode('study-guide')}
                      className="w-full flex items-start gap-3 p-4 bg-background/50 rounded-lg border border-border hover:bg-accent/20 transition-colors text-left"
                    >
                      <BookOpen className="size-5 text-blue-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h4 className="mb-1 text-foreground">{guide.title}</h4>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="size-3 fill-yellow-400 text-yellow-400" />
                            {guide.rating}
                          </span>
                          <span>{guide.pages}</span>
                          <span>• {guide.studiedBy}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Practice Section */}
              <div>
                <h3 className="mb-4 text-foreground">Practice</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setSelectedCramSheet('ultimate');
                      setViewMode('flashcards');
                    }}
                    className="w-full bg-gradient-to-br from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-lg p-6 text-center hover:from-blue-600/15 hover:to-blue-600/10 transition-all"
                  >
                    <div className="inline-flex items-center justify-center size-16 bg-blue-600 text-white rounded-full mb-4">
                      <Brain className="size-8" />
                    </div>
                    <h4 className="mb-2 text-foreground font-semibold">Study with Flashcards</h4>
                    <p className="text-sm text-muted-foreground mb-4">Master key concepts</p>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Units */}
          {units.map((unit, unitIndex) => (
            <div key={unitIndex} className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-2xl mb-6 text-foreground">
                Unit {unit.number}: {unit.title}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Learn Section */}
                <div>
                  <h3 className="mb-4 text-foreground">Learn</h3>
                  <button
                    onClick={() => {
                      setSelectedUnitForStudy(unit.number);
                      setViewMode('study-guide');
                    }}
                    className="w-full flex items-start gap-3 p-4 bg-background/50 rounded-lg border border-border hover:bg-accent/20 transition-colors text-left"
                  >
                    <BookOpen className="size-5 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h4 className="mb-1 text-foreground">Unit {unit.number} Study Guide</h4>
                      <p className="text-sm text-muted-foreground">Comprehensive notes and explanations</p>
                    </div>
                  </button>
                </div>

                {/* Practice Section */}
                <div>
                  <h3 className="mb-4 text-foreground">Practice</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        const unitQuestions = macroMCQQuestions.filter(q => q.unit?.includes(`Unit ${unit.number}`));
                        if (unitQuestions.length > 0) {
                          setSelectedUnitForMCQ(unit.number);
                          setViewMode('mcq');
                        }
                      }}
                      className="w-full bg-gradient-to-br from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-lg p-4 text-center hover:from-blue-600/15 transition-all"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Play className="size-5 text-blue-600" />
                        <span className="text-foreground font-medium">Practice MCQs</span>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => {
                        setSelectedUnit(unit.number);
                        setViewMode('unit-flashcards');
                      }}
                      className="w-full bg-gradient-to-br from-purple-600/10 to-purple-600/5 border border-purple-600/20 rounded-lg p-4 text-center hover:from-purple-600/15 transition-all"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Brain className="size-5 text-purple-600" />
                        <span className="text-foreground font-medium">Study Flashcards</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
