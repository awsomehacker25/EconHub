import { useState, useEffect } from 'react';
import { getAllResources, createResource, updateResource, deleteResource } from '../../lib/resourceService';
import { Resource } from '../../lib/types';
import { Database, RefreshCw, Plus, Edit, Trash2, CheckCircle, AlertCircle, FileText, Video, Target, Library } from 'lucide-react';
import { ref, onValue, off } from 'firebase/database';
import { database } from '../../lib/firebase';

export default function AdminResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'PDF' as Resource['type'],
    category: 'Study Guides',
    url: '',
    thumbnailUrl: '',
    author: '',
    tags: ''
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadResources = async () => {
    setRefreshing(true);
    try {
      const data = await getAllResources();
      setResources(data);
    } catch (error) {
      console.error('Error loading resources:', error);
      setMessage({ type: 'error', text: 'Failed to load resources' });
    } finally {
      setLoading(false);
      setRefreshing(false);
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

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'PDF',
      category: 'Study Guides',
      url: '',
      thumbnailUrl: '',
      author: '',
      tags: ''
    });
    setEditingResource(null);
    setShowForm(false);
    setMessage(null);
  };

  const handleEdit = (resource: Resource) => {
    setFormData({
      title: resource.title,
      description: resource.description,
      type: resource.type,
      category: resource.category,
      url: resource.url,
      thumbnailUrl: resource.thumbnailUrl || '',
      author: resource.author,
      tags: resource.tags.join(', ')
    });
    setEditingResource(resource);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const resourceData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        downloads: editingResource?.downloads || 0,
        rating: editingResource?.rating || 0,
        ratingCount: editingResource?.ratingCount || 0
      };

      if (editingResource) {
        await updateResource(editingResource.id, resourceData);
        setMessage({ type: 'success', text: 'Resource updated successfully!' });
      } else {
        await createResource(resourceData);
        setMessage({ type: 'success', text: 'Resource created successfully!' });
      }

      resetForm();
      loadResources();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to save resource' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (resourceId: string) => {
    if (!confirm('Are you sure you want to delete this resource?')) return;

    try {
      await deleteResource(resourceId);
      setMessage({ type: 'success', text: 'Resource deleted successfully!' });
      loadResources();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to delete resource' });
    }
  };

  const handleResetRatings = async () => {
    if (!confirm('Are you sure you want to reset ALL resource ratings? This cannot be undone.')) return;

    try {
      setSaving(true);
      setMessage(null);

      // Reset ratings for all resources
      const resetPromises = resources.map(resource =>
        updateResource(resource.id, { rating: 0, ratingCount: 0 })
      );

      await Promise.all(resetPromises);

      setMessage({ type: 'success', text: 'All resource ratings have been reset to 0!' });
      loadResources();
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to reset ratings' });
    } finally {
      setSaving(false);
    }
  };

  const getTypeIcon = (type: Resource['type']) => {
    switch (type) {
      case 'PDF': return <FileText className="size-4" />;
      case 'Video': return <Video className="size-4" />;
      case 'Mock Exam': return <Target className="size-4" />;
      case 'Interactive': return <Library className="size-4" />;
      default: return <FileText className="size-4" />;
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-8">
        <div className="text-center">
          <RefreshCw className="size-8 mx-auto mb-4 animate-spin text-muted-foreground" />
          <p className="text-muted-foreground">Loading resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Database className="size-8 text-primary" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">Resource Management</h2>
              <p className="text-sm text-muted-foreground">Manage study resources in your database</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={loadResources}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`size-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={handleResetRatings}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`size-4 ${saving ? 'animate-spin' : ''}`} />
              <span>Reset Ratings</span>
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              <Plus className="size-4" />
              <span>Add Resource</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <FileText className="size-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">{resources.length}</div>
                <div className="text-sm text-muted-foreground">Total Resources</div>
              </div>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Video className="size-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {resources.filter(r => r.type === 'Video').length}
                </div>
                <div className="text-sm text-muted-foreground">Video Resources</div>
              </div>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Target className="size-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {resources.filter(r => r.type === 'Mock Exam').length}
                </div>
                <div className="text-sm text-muted-foreground">Mock Exams</div>
              </div>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Library className="size-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {resources.reduce((sum, r) => sum + r.downloads, 0).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Total Downloads</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-muted rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingResource ? 'Edit Resource' : 'Add New Resource'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Resource['type'] })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  >
                    <option value="PDF">PDF</option>
                    <option value="Video">Video</option>
                    <option value="Mock Exam">Mock Exam</option>
                    <option value="Study Guide">Study Guide</option>
                    <option value="Interactive">Interactive</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                    required
                  >
                    <option value="Study Guides">Study Guides</option>
                    <option value="Video Tutorials">Video Tutorials</option>
                    <option value="Practice Tests">Practice Tests</option>
                    <option value="Interactive Guides">Interactive Guides</option>
                    <option value="Formula Sheets">Formula Sheets</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Author</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  placeholder="https://..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Thumbnail URL (optional)</label>
                  <input
                    type="url"
                    value={formData.thumbnailUrl}
                    onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                    placeholder="AP Micro, FRQ, Practice"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
                >
                  {saving ? <RefreshCw className="size-4 animate-spin" /> : <CheckCircle className="size-4" />}
                  <span>{saving ? 'Saving...' : editingResource ? 'Update' : 'Create'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 bg-muted rounded-lg hover:bg-accent"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
            )}
            <p className={message.type === 'success' ? 'text-green-900' : 'text-red-900'}>
              {message.text}
            </p>
          </div>
        )}

        {/* Resources List */}
        {resources.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground mb-3">Resources in Database</h3>
            {resources.map((resource) => (
              <div key={resource.id} className="bg-muted rounded-lg p-4 flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {getTypeIcon(resource.type)}
                    <div className="font-medium text-foreground">{resource.title}</div>
                    <div className="text-sm text-muted-foreground bg-background px-2 py-1 rounded">
                      {resource.type}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {resource.category} • By {resource.author} • {resource.downloads} downloads • {resource.rating}⭐ ({resource.ratingCount} ratings)
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(resource)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Edit className="size-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(resource.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Database className="size-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">No resources in database</p>
            <p className="text-sm text-muted-foreground">
              Click "Add Resource" to create your first resource
            </p>
          </div>
        )}
      </div>
    </div>
  );
}