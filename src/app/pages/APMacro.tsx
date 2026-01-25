import { BookOpen, ClipboardCheck, FileText, Calculator, Star, Eye, Brain, Play, Pencil } from 'lucide-react';
import { Header } from '../components/Header';

export default function APMacro() {
  const quickActions = [
    {
      icon: <ClipboardCheck className="size-8 text-blue-600" />,
      title: 'Multiple Choice Practice',
      subtitle: '520+ questions',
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
      subtitle: 'Full macroeconomics test match',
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
      title: 'Fiscal and Monetary Policy Charts',
      rating: 5.0,
      reviews: 1350,
      studiedBy: 'Studied by 6.2k people',
      icon: '💰',
    },
    {
      title: 'AP Macro Formula Sheet (FIF)',
      rating: 5.0,
      reviews: 1120,
      studiedBy: 'Studied by 5.1k people',
      icon: '📐',
    },
    {
      title: 'Key Graphs for AP Macroeconomics (FIF)',
      rating: 4.9,
      reviews: 945,
      studiedBy: 'Studied by 4.3k people',
      icon: '📊',
    },
  ];

  const studyGuides = [
    {
      title: 'AP Macroeconomics Ultimate Guide',
      rating: 4.9,
      pages: 192,
      studiedBy: 'Studied by 9.8k people',
    },
    {
      title: 'AP Macroeconomics Ultimate Guide',
      rating: 4.6,
      pages: 165,
      studiedBy: 'Studied by 7.1k people',
    },
  ];

  const units = [
    {
      number: 1,
      title: 'Basic Economic Concepts',
      guides: [
        {
          title: 'Unit 1 - Basic Economic Concepts Guide',
          rating: 4.7,
          pages: 145,
          studiedBy: 'Studied by 13.2k people',
        },
        {
          title: 'Unit 1 - Basic Economic Concepts Guide',
          rating: 4.5,
          pages: 132,
          studiedBy: 'Studied by 6.9k people',
        },
      ],
    },
    {
      number: 2,
      title: 'Economic Indicators and Business Cycle',
      guides: [
        {
          title: 'Unit 2 - Economic Indicators and Business Cycle Guide',
          rating: 4.8,
          pages: 188,
          studiedBy: 'Studied by 16.5k people',
        },
        {
          title: 'Unit 2 - Economic Indicators and Business Cycle Guide',
          rating: 4.5,
          pages: 167,
          studiedBy: 'Studied by 9.2k people',
        },
      ],
    },
    {
      number: 3,
      title: 'National Income and Price Determination',
      guides: [
        {
          title: 'Unit 3 - National Income and Price Determination Guide',
          rating: 4.9,
          pages: 201,
          studiedBy: 'Studied by 12.7k people',
        },
        {
          title: 'Unit 3 - National Income and Price Determination Guide',
          rating: 4.6,
          pages: 178,
          studiedBy: 'Studied by 7.8k people',
        },
      ],
    },
    {
      number: 4,
      title: 'Financial Sector',
      guides: [
        {
          title: 'Unit 4 - Financial Sector Guide',
          rating: 4.7,
          pages: 172,
          studiedBy: 'Studied by 11.4k people',
        },
        {
          title: 'Unit 4 - Financial Sector Guide',
          rating: 4.4,
          pages: 154,
          studiedBy: 'Studied by 6.5k people',
        },
      ],
    },
    {
      number: 5,
      title: 'Stabilization Policies',
      guides: [
        {
          title: 'Unit 5 - Stabilization Policies Guide',
          rating: 4.8,
          pages: 195,
          studiedBy: 'Studied by 10.9k people',
        },
        {
          title: 'Unit 5 - Stabilization Policies Guide',
          rating: 4.5,
          pages: 169,
          studiedBy: 'Studied by 6.2k people',
        },
      ],
    },
    {
      number: 6,
      title: 'Open Economy - International Trade and Finance',
      guides: [
        {
          title: 'Unit 6 - Open Economy Guide',
          rating: 4.6,
          pages: 183,
          studiedBy: 'Studied by 9.6k people',
        },
        {
          title: 'Unit 6 - Open Economy Guide',
          rating: 4.3,
          pages: 158,
          studiedBy: 'Studied by 5.8k people',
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
            <div className="text-4xl">🌍</div>
            <h1 className="text-3xl text-foreground">AP Macroeconomics</h1>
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
