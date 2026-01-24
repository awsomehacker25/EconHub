import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { CourseCard } from '../components/CourseCard';
import { getAllCourses } from '../../lib/courseService';
import { getUserProgress } from '../../lib/progressService';
import { useAuth } from '../../contexts/AuthContext';
import { Course } from '../../lib/types';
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

// Icon mapping for dynamic icon rendering
const iconMap: Record<string, React.ReactElement> = {
  TrendingUp: <TrendingUp className="size-6" />,
  Calculator: <Calculator className="size-6" />,
  Target: <Target className="size-6" />,
  Users: <Users className="size-6" />,
  Library: <Library className="size-6" />,
  Brain: <Brain className="size-6" />,
  Award: <Award className="size-6" />,
  BookOpen: <BookOpen className="size-6" />
};

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const coursesData = await getAllCourses();
        
        // If user is logged in, get their progress
        if (currentUser) {
          const userProgress = await getUserProgress(currentUser.uid);
          
          // Merge progress with courses
          const coursesWithProgress = coursesData.map(course => ({
            ...course,
            progress: userProgress[course.id]?.progress || 0
          }));
          
          setCourses(coursesWithProgress);
        } else {
          setCourses(coursesData);
        }
      } catch (error) {
        console.error('Error loading courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [currentUser]);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleCourseClick = (courseId: string) => {
    navigate(`/course/${courseId}`);
  };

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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
                />
              </div>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors border border-border"
              >
                <option value="all">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Course Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">{courses.length}</div>
              <div className="text-sm text-muted-foreground">Total Courses</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">3</div>
              <div className="text-sm text-muted-foreground">Difficulty Levels</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">
                {courses.reduce((sum, c) => sum + (c.enrolled || 0), 0).toLocaleString()}
              </div>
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
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
              <p className="mt-4 text-muted-foreground">Loading courses...</p>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No courses found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div 
                  key={course.id} 
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleCourseClick(course.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${course.color}`}>
                      {iconMap[course.icon] || <BookOpen className="size-6" />}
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

                  {course.progress && course.progress > 0 && (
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

                  <button 
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCourseClick(course.id);
                    }}
                  >
                    {course.progress && course.progress > 0 ? 'Continue Learning' : 'Start Course'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Categories */}
        <section className="mt-12">
          <h2 className="text-2xl mb-6 text-foreground">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Core Economics', count: courses.filter(c => c.category === 'Core Economics').length, icon: <TrendingUp className="size-5" /> },
              { name: 'Advanced Topics', count: courses.filter(c => c.category === 'Advanced Topics').length, icon: <Target className="size-5" /> },
              { name: 'Applied Economics', count: courses.filter(c => c.category === 'Applied Economics').length, icon: <Calculator className="size-5" /> },
              { name: 'Specialized Fields', count: courses.filter(c => c.category === 'Specialized Fields').length, icon: <Brain className="size-5" /> }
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