import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { ResourceCard } from '../components/ResourceCard';
import { getAllResources, incrementDownloadCount, rateResource } from '../../lib/resourceService';
import { Resource } from '../../lib/types';
import { useAuth } from '../../contexts/AuthContext';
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
  Star,
  RefreshCw
} from 'lucide-react';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../../lib/firebase';

export default function Resources() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const loadResources = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllResources();
      setResources(data);
    } catch (err) {
      setError('Failed to load resources');
      console.error('Error loading resources:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const resourcesRef = ref(database, 'resources');
    const unsubscribe = onValue(resourcesRef, async () => {
      await loadResources();
    });

    return () => {
      off(resourcesRef);
    };
  }, []);

  const handleDownload = async (resourceId: string, url: string) => {
    setDownloadingId(resourceId);
    try {
      // Open the resource URL in a new tab
      window.open(url, '_blank');

      // Increment download count
      await incrementDownloadCount(resourceId, user?.uid);

      // Update local state
      setResources(prev => prev.map(r =>
        r.id === resourceId ? { ...r, downloads: r.downloads + 1 } : r
      ));
    } catch (err) {
      console.error('Error incrementing download count:', err);
      // Still open the URL even if incrementing fails
      window.open(url, '_blank');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleRating = async (resourceId: string, rating: number) => {
    try {
      const result = await rateResource(resourceId, rating);
      
      // Update local state with the new rating data
      setResources(prev => prev.map(r =>
        r.id === resourceId
          ? {
              ...r,
              rating: result.newRating,
              ratingCount: result.newRatingCount
            }
          : r
      ));
    } catch (err) {
      console.error('Error rating resource:', err);
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Study Guides': return { icon: <FileText className="size-5" />, color: 'bg-blue-50 text-blue-600' };
      case 'Video Tutorials': return { icon: <Video className="size-5" />, color: 'bg-green-50 text-green-600' };
      case 'Practice Tests': return { icon: <Target className="size-5" />, color: 'bg-purple-50 text-purple-600' };
      case 'Interactive Guides': return { icon: <Library className="size-5" />, color: 'bg-orange-50 text-orange-600' };
      case 'Formula Sheets': return { icon: <Calculator className="size-5" />, color: 'bg-pink-50 text-pink-600' };
      default: return { icon: <FileText className="size-5" />, color: 'bg-gray-50 text-gray-600' };
    }
  };

  const categories = [
    { name: 'All', count: resources.length, icon: <Library className="size-5" />, color: 'bg-gray-50 text-gray-600' },
    { name: 'Study Guides', count: resources.filter(r => r.category === 'Study Guides').length, icon: <FileText className="size-5" />, color: 'bg-blue-50 text-blue-600' },
    { name: 'Video Tutorials', count: resources.filter(r => r.category === 'Video Tutorials').length, icon: <Video className="size-5" />, color: 'bg-green-50 text-green-600' },
    { name: 'Practice Tests', count: resources.filter(r => r.category === 'Practice Tests').length, icon: <Target className="size-5" />, color: 'bg-purple-50 text-purple-600' },
    { name: 'Interactive Guides', count: resources.filter(r => r.category === 'Interactive Guides').length, icon: <Library className="size-5" />, color: 'bg-orange-50 text-orange-600' },
    { name: 'Formula Sheets', count: resources.filter(r => r.category === 'Formula Sheets').length, icon: <Calculator className="size-5" />, color: 'bg-pink-50 text-pink-600' }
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
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
                />
              </div>
              <button
                onClick={loadResources}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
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
              <div className="text-2xl font-bold text-foreground">
                {resources.reduce((sum, r) => sum + r.downloads, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Total Downloads</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">
                {resources.length > 0 ? (resources.reduce((sum, r) => sum + r.rating, 0) / resources.length).toFixed(1) : '0.0'}
              </div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">{categories.length - 1}</div>
              <div className="text-sm text-muted-foreground">Resource Types</div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-foreground">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                onClick={() => setSelectedCategory(category.name)}
                className={`bg-card border border-border rounded-lg p-4 hover:bg-accent transition-colors cursor-pointer ${
                  selectedCategory === category.name ? 'ring-2 ring-primary' : ''
                }`}
              >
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
          {loading ? (
            <div className="text-center py-12">
              <RefreshCw className="size-8 mx-auto mb-4 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">Loading resources...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={loadResources}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              >
                Try Again
              </button>
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <Library className="size-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No resources found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getCategoryIcon(resource.category).color}`}>
                      {getCategoryIcon(resource.category).icon}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="size-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-muted-foreground">{resource.rating}</span>
                      <span className="text-xs text-muted-foreground">({resource.ratingCount})</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold mb-2 text-foreground">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <span>By {resource.author}</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Download className="size-4" />
                      <span>{resource.downloads.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Rate:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled = star <= Math.floor(resource.rating);

                          return (
                            <button
                              key={star}
                              onClick={() => handleRating(resource.id, star)}
                              className="transition-colors hover:scale-110"
                              title={`Rate ${star} star${star > 1 ? 's' : ''}`}
                            >
                              <Star
                                className={`size-4 ${
                                  isFilled
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300 hover:text-yellow-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(resource.id, resource.url)}
                    disabled={downloadingId === resource.id}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {downloadingId === resource.id ? (
                      <RefreshCw className="size-4 animate-spin" />
                    ) : (
                      <Download className="size-4" />
                    )}
                    <span>
                      {downloadingId === resource.id ? 'Opening...' :
                       resource.type === 'Video' ? 'Watch' :
                       resource.type === 'Interactive' ? 'Open' :
                       'Download'}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}