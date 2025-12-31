'use client';

import { Header } from '@/components/Header';
import { CourseCard } from '@/components/CourseCard';
import {
  TrendingUp,
  Calculator,
  BookOpen,
  Users,
  FileText,
  Video,
  Library,
  Target,
  Award,
  GraduationCap,
  Brain,
  Search,
  Filter
} from 'lucide-react';

export default function Courses() {
  const courses = [
    {
      title: "Microeconomics",
      description: "Study consumer behavior, market structures, and the allocation of resources in individual markets.",
      icon: <TrendingUp className="size-6" />,
      color: "bg-blue-50 text-blue-600",
      progress: 68,
      lessonCount: 24,
      level: "Intermediate",
      duration: "8 weeks",
      enrolled: 1247
    },
    {
      title: "Macroeconomics",
      description: "Understand national economies, GDP, inflation, unemployment, and fiscal & monetary policies.",
      icon: <Calculator className="size-6" />,
      color: "bg-green-50 text-green-600",
      progress: 45,
      lessonCount: 28,
      level: "Intermediate",
      duration: "10 weeks",
      enrolled: 982
    },
    {
      title: "Econometrics",
      description: "Learn statistical methods for testing hypotheses and forecasting future economic trends.",
      icon: <Target className="size-6" />,
      color: "bg-purple-50 text-purple-600",
      progress: 32,
      lessonCount: 20,
      level: "Advanced",
      duration: "12 weeks",
      enrolled: 756
    },
    {
      title: "International Trade",
      description: "Explore global markets, trade policies, exchange rates, and international economic relations.",
      icon: <Users className="size-6" />,
      color: "bg-orange-50 text-orange-600",
      progress: 0,
      lessonCount: 18,
      level: "Intermediate",
      duration: "6 weeks",
      enrolled: 543
    },
    {
      title: "Development Economics",
      description: "Examine economic growth, poverty reduction, and development strategies in emerging markets.",
      icon: <Library className="size-6" />,
      color: "bg-pink-50 text-pink-600",
      progress: 15,
      lessonCount: 22,
      level: "Advanced",
      duration: "9 weeks",
      enrolled: 678
    },
    {
      title: "Game Theory",
      description: "Analyze strategic decision-making, Nash equilibrium, and competitive behavior in economics.",
      icon: <Brain className="size-6" />,
      color: "bg-indigo-50 text-indigo-600",
      progress: 0,
      lessonCount: 16,
      level: "Advanced",
      duration: "7 weeks",
      enrolled: 432
    },
    {
      title: "Environmental Economics",
      description: "Study the economic aspects of environmental issues and sustainable development policies.",
      icon: <Award className="size-6" />,
      color: "bg-teal-50 text-teal-600",
      progress: 0,
      lessonCount: 20,
      level: "Intermediate",
      duration: "8 weeks",
      enrolled: 345
    },
    {
      title: "Behavioral Economics",
      description: "Explore how psychological factors influence economic decision-making and market behavior.",
      icon: <BookOpen className="size-6" />,
      color: "bg-yellow-50 text-yellow-600",
      progress: 0,
      lessonCount: 18,
      level: "Intermediate",
      duration: "6 weeks",
      enrolled: 567
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <section className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl mb-2 text-foreground">Course Catalog</h1>
              <p className="text-muted-foreground">
                Explore our comprehensive collection of economics courses designed for students at all levels.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                <Filter className="size-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>

          {/* Course Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">{courses.length}</div>
              <div className="text-sm text-muted-foreground">Total Courses</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">4</div>
              <div className="text-sm text-muted-foreground">Difficulty Levels</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">5.2k+</div>
              <div className="text-sm text-muted-foreground">Students Enrolled</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">4.8</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${course.color}`}>
                    {course.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">{course.level}</div>
                    <div className="text-xs text-muted-foreground">{course.duration}</div>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-2 text-foreground">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{course.description}</p>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>{course.lessonCount} lessons</span>
                  <span>{course.enrolled.toLocaleString()} enrolled</span>
                </div>

                {course.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="text-foreground">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mt-12">
          <h2 className="text-2xl mb-6 text-foreground">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Core Economics', count: 6, icon: <TrendingUp className="size-5" /> },
              { name: 'Advanced Topics', count: 4, icon: <Target className="size-5" /> },
              { name: 'Applied Economics', count: 3, icon: <Calculator className="size-5" /> },
              { name: 'Specialized Fields', count: 5, icon: <Brain className="size-5" /> }
            ].map((category, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-4 hover:bg-accent transition-colors cursor-pointer">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-muted rounded-lg">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count} courses</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
