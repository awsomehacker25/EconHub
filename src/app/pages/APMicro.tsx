import { BookOpen, ClipboardCheck, FileText, Calculator, Star, Eye, Brain, Play, Pencil } from 'lucide-react';
import { Header } from '../components/Header';

export default function APMicro() {
  const quickActions = [
    {
      icon: <ClipboardCheck className="size-8 text-blue-600" />,
      title: 'Multiple Choice Practice',
      subtitle: '450+ questions',
      color: 'bg-blue-50 border-blue-200',
    },
    {
      icon: <Pencil className="size-8 text-indigo-600" />,
      title: 'Free Response Practice',
      subtitle: 'FRQ questions with tips',
      color: 'bg-indigo-50 border-indigo-200',
    },
    {
      icon: <FileText className="size-8 text-sky-600" />,
      title: 'Mock Exam',
      subtitle: 'Full microeconomics test match',
      color: 'bg-sky-50 border-sky-200',
    },
    {
      icon: <Calculator className="size-8 text-cyan-600" />,
      title: 'AP Score Calculator',
      subtitle: 'Calculate your AP score',
      color: 'bg-cyan-50 border-cyan-200',
    },
  ];

  const cramSheets = [
    {
      title: 'Determinants of Supply & Demand',
      rating: 5.0,
      reviews: 1200,
      studiedBy: 'Studied by 5.6k people',
      icon: '📊',
    },
    {
      title: 'AP Micro Formula Sheet (FIF)',
      rating: 5.0,
      reviews: 987,
      studiedBy: 'Studied by 4.2k people',
      icon: '📐',
    },
    {
      title: 'Graphs to Know for AP Microeconomics (FIF)',
      rating: 4.9,
      reviews: 856,
      studiedBy: 'Studied by 3.7k people',
      icon: '📈',
    },
  ];

  const studyGuides = [
    {
      title: 'AP Microeconomics Ultimate Guide',
      rating: 4.8,
      pages: 178,
      studiedBy: 'Studied by 8.6k people',
    },
    {
      title: 'AP Microeconomics Ultimate Guide',
      rating: 4.5,
      pages: 150,
      studiedBy: 'Studied by 6.2k people',
    },
  ];

  const units = [
    {
      number: 1,
      title: 'Basic Economic Concepts',
      guides: [
        {
          title: 'Unit 1 - Basic Economic Concepts Guide',
          rating: 4.8,
          pages: 163,
          studiedBy: 'Studied by 14.8k people',
        },
        {
          title: 'Unit 1 - Basic Economic Concepts Guide',
          rating: 4.6,
          pages: 148,
          studiedBy: 'Studied by 7.5k people',
        },
      ],
    },
    {
      number: 2,
      title: 'Supply and Demand',
      guides: [
        {
          title: 'Unit 2 - Supply and Demand Guide',
          rating: 4.9,
          pages: 176,
          studiedBy: 'Studied by 15.2k people',
        },
        {
          title: 'Unit 2 - Supply and Demand Guide',
          rating: 4.4,
          pages: 151,
          studiedBy: 'Studied by 8.0k people',
        },
      ],
    },
    {
      number: 3,
      title: 'Production, Cost, and the Perfect Competition Model',
      guides: [
        {
          title: 'Unit 3 - Production, Cost, and the Perfect Competition Model Guide',
          rating: 4.7,
          pages: 167,
          studiedBy: 'Studied by 10.4k people',
        },
        {
          title: 'Unit 3 - Production, Cost, and the Perfect Competition Model Guide',
          rating: 4.4,
          pages: 148,
          studiedBy: 'Studied by 6.7k people',
        },
      ],
    },
    {
      number: 4,
      title: 'Imperfect Competition',
      guides: [
        {
          title: 'Unit 4 - Imperfect Competition Guide',
          rating: 4.6,
          pages: 142,
          studiedBy: 'Studied by 9.1k people',
        },
        {
          title: 'Unit 4 - Imperfect Competition Guide',
          rating: 4.3,
          pages: 128,
          studiedBy: 'Studied by 5.8k people',
        },
      ],
    },
    {
      number: 5,
      title: 'Factor Markets',
      guides: [
        {
          title: 'Unit 5 - Factor Markets Guide',
          rating: 4.5,
          pages: 134,
          studiedBy: 'Studied by 8.3k people',
        },
        {
          title: 'Unit 5 - Factor Markets Guide',
          rating: 4.2,
          pages: 119,
          studiedBy: 'Studied by 5.1k people',
        },
      ],
    },
    {
      number: 6,
      title: 'Market Failure and Government',
      guides: [
        {
          title: 'Unit 6 - Market Failure and Government Guide',
          rating: 4.7,
          pages: 156,
          studiedBy: 'Studied by 9.8k people',
        },
        {
          title: 'Unit 6 - Market Failure and Government Guide',
          rating: 4.4,
          pages: 141,
          studiedBy: 'Studied by 6.4k people',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8 pb-12">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="text-4xl">📊</div>
            <h1 className="text-3xl text-foreground">AP Microeconomics</h1>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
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
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center gap-2">
                      <BookOpen className="size-4" />
                      View note
                    </button>
                    <button className="px-4 py-2 bg-card border border-border text-foreground rounded-lg hover:bg-accent transition-colors text-sm flex items-center gap-2">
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
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-background/50 rounded-lg border border-border hover:bg-accent/20 transition-colors"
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
                    </div>
                  ))}
                </div>
              </div>

              {/* Practice Section */}
              <div>
                <h3 className="mb-4 text-foreground">Practice</h3>
                <div className="bg-gradient-to-br from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-lg p-6 text-center">
                  <div className="inline-flex items-center justify-center size-16 bg-blue-600 text-white rounded-full mb-4">
                    <Play className="size-8" />
                  </div>
                  <h4 className="mb-2 text-foreground">Take a practice test</h4>
                  <p className="text-sm text-muted-foreground mb-4">Free questions to prep</p>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <span className="text-red-500">Struggled?</span>
                    <button className="text-blue-600 hover:underline">View more notes</button>
                    <span className="text-foreground">&</span>
                    <button className="text-blue-600 hover:underline">flashcards</button>
                  </div>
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
                  <div className="space-y-3">
                    {unit.guides.map((guide, guideIndex) => (
                      <div
                        key={guideIndex}
                        className="flex items-start gap-3 p-4 bg-background/50 rounded-lg border border-border hover:bg-accent/20 transition-colors"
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
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practice Section */}
                <div>
                  <h3 className="mb-4 text-foreground">Practice</h3>
                  <div className="bg-gradient-to-br from-blue-600/10 to-blue-600/5 border border-blue-600/20 rounded-lg p-6 text-center">
                    <div className="inline-flex items-center justify-center size-16 bg-blue-600 text-white rounded-full mb-4">
                      <Play className="size-8" />
                    </div>
                    <h4 className="mb-2 text-foreground">Take a practice test</h4>
                    <p className="text-sm text-muted-foreground mb-4">Free questions to prep</p>
                    <div className="flex items-center justify-center gap-2 text-sm">
                      <span className="text-red-500">Struggled?</span>
                      <button className="text-blue-600 hover:underline">View more notes</button>
                      <span className="text-foreground">&</span>
                      <button className="text-blue-600 hover:underline">flashcards</button>
                    </div>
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
