'use client';

import { Header } from '@/components/Header';
import { ResourceCard } from '@/components/ResourceCard';
import {
  FileText,
  Video,
  Library,
  Target,
  Download,
  Search,
  Filter,
  BookOpen,
  Calculator,
  TrendingUp,
  Users,
  Star
} from 'lucide-react';

export default function Resources() {
  const resources = [
    {
      title: "Microeconomics Complete Notes",
      type: "PDF Document",
      icon: <FileText className="size-5" />,
      iconColor: "bg-blue-50 text-blue-600",
      downloads: 1243,
      rating: 4.8,
      size: "2.4 MB",
      author: "Dr. Sarah Johnson"
    },
    {
      title: "Supply and Demand Analysis",
      type: "Video Tutorial",
      icon: <Video className="size-5" />,
      iconColor: "bg-green-50 text-green-600",
      downloads: 892,
      rating: 4.9,
      size: "45 min",
      author: "Prof. Michael Chen"
    },
    {
      title: "Macro Policy Case Studies",
      type: "PDF Document",
      icon: <FileText className="size-5" />,
      iconColor: "bg-purple-50 text-purple-600",
      downloads: 756,
      rating: 4.7,
      size: "1.8 MB",
      author: "Dr. Emily Rodriguez"
    },
    {
      title: "Statistical Analysis Guide",
      type: "Interactive Guide",
      icon: <Library className="size-5" />,
      iconColor: "bg-orange-50 text-orange-600",
      downloads: 654,
      rating: 4.6,
      size: "Interactive",
      author: "Dr. James Wilson"
    },
    {
      title: "Economic Models Explained",
      type: "Video Series",
      icon: <Video className="size-5" />,
      iconColor: "bg-pink-50 text-pink-600",
      downloads: 987,
      rating: 4.8,
      size: "3 episodes",
      author: "Prof. Lisa Thompson"
    },
    {
      title: "Exam Preparation Kit",
      type: "Study Bundle",
      icon: <Target className="size-5" />,
      iconColor: "bg-indigo-50 text-indigo-600",
      downloads: 1432,
      rating: 4.9,
      size: "5 files",
      author: "EconHub Team"
    },
    {
      title: "Game Theory Fundamentals",
      type: "PDF Document",
      icon: <FileText className="size-5" />,
      iconColor: "bg-teal-50 text-teal-600",
      downloads: 567,
      rating: 4.5,
      size: "3.2 MB",
      author: "Dr. Robert Kim"
    },
    {
      title: "International Trade Examples",
      type: "Video Tutorial",
      icon: <Video className="size-5" />,
      iconColor: "bg-yellow-50 text-yellow-600",
      downloads: 723,
      rating: 4.7,
      size: "32 min",
      author: "Prof. Maria Garcia"
    }
  ];

  const categories = [
    { name: 'Study Notes', count: 12, icon: <FileText className="size-5" />, color: 'bg-blue-50 text-blue-600' },
    { name: 'Video Tutorials', count: 8, icon: <Video className="size-5" />, color: 'bg-green-50 text-green-600' },
    { name: 'Practice Tests', count: 15, icon: <Target className="size-5" />, color: 'bg-purple-50 text-purple-600' },
    { name: 'Interactive Guides', count: 6, icon: <Library className="size-5" />, color: 'bg-orange-50 text-orange-600' },
    { name: 'Formula Sheets', count: 9, icon: <Calculator className="size-5" />, color: 'bg-pink-50 text-pink-600' },
    { name: 'Case Studies', count: 11, icon: <BookOpen className="size-5" />, color: 'bg-indigo-50 text-indigo-600' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <section className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl mb-2 text-foreground">Study Resources</h1>
              <p className="text-muted-foreground">
                Access comprehensive study materials, video tutorials, and practice resources to excel in your economics studies.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                <Filter className="size-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>

          {/* Resource Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">{resources.length}</div>
              <div className="text-sm text-muted-foreground">Resources Available</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">8.5k+</div>
              <div className="text-sm text-muted-foreground">Total Downloads</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">4.7</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">6</div>
              <div className="text-sm text-muted-foreground">Resource Types</div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-foreground">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-4 hover:bg-accent transition-colors cursor-pointer">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className={`p-3 rounded-lg ${category.color}`}>
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{category.name}</h3>
                    <p className="text-xs text-muted-foreground">{category.count} items</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resources Grid */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-foreground">Featured Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${resource.iconColor}`}>
                    {resource.icon}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-muted-foreground">{resource.rating}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-2 text-foreground">{resource.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{resource.type}</p>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>By {resource.author}</span>
                  <span>{resource.size}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Download className="size-4" />
                    <span>{resource.downloads.toLocaleString()}</span>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  <Download className="size-4" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Downloads */}
        <section>
          <h2 className="text-2xl mb-6 text-foreground">Recently Downloaded</h2>
          <div className="bg-card border border-border rounded-lg divide-y divide-border">
            {[
              { title: 'Microeconomics Complete Notes', time: '2 hours ago', type: 'PDF' },
              { title: 'Supply and Demand Analysis', time: '1 day ago', type: 'Video' },
              { title: 'Macro Policy Case Studies', time: '2 days ago', type: 'PDF' },
              { title: 'Statistical Analysis Guide', time: '3 days ago', type: 'Interactive' },
            ].map((download, index) => (
              <div key={index} className="p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      {download.type === 'PDF' ? <FileText className="size-4" /> : download.type === 'Video' ? <Video className="size-4" /> : <Library className="size-4" />}
                    </div>
                    <div>
                      <p className="text-foreground">{download.title}</p>
                      <p className="text-sm text-muted-foreground">Downloaded {download.time}</p>
                    </div>
                  </div>
                  <button className="text-primary hover:underline text-sm">
                    Download Again
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
