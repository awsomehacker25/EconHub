import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import {
  Users,
  MessageCircle,
  TrendingUp,
  Search,
  Filter,
  User,
  Clock,
  ThumbsUp,
  MessageSquare,
  Share,
  Plus,
  Star,
  Send,
  Heart,
  Flame,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  BarChart3,
  Activity,
  Award,
  Zap,
  Target,
  BookOpen,
  Calendar,
  Eye,
  Edit,
  Check,
  X,
  Trash2
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  getAllDiscussions,
  getCommentsByDiscussionId,
  getAllComments,
  createDiscussion,
  createComment,
  updateDiscussion,
  updateComment,
  deleteDiscussion,
  deleteComment,
  likeDiscussion,
  likeComment,
  getTopContributors,
  subscribeToDiscussions,
  subscribeToComments,
  subscribeToAllComments,
  calculateDiscussionScore
} from '../../lib/communityService';
import { Discussion, Comment, UserStats } from '../../lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';

// Helper function to filter out unwanted avatar URLs
const shouldFilterAvatar = (avatarUrl?: string) => {
  if (!avatarUrl) return false;
  // Filter out Google profile picture URLs
  return avatarUrl.includes('googleusercontent.com');
};

export default function Community() {
  const { user } = useAuth();
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [topContributors, setTopContributors] = useState<UserStats[]>([]);
  const [sortBy, setSortBy] = useState<'new' | 'top' | 'hot' | 'rising'>('new');
  const [loading, setLoading] = useState(true);
  const [showNewDiscussion, setShowNewDiscussion] = useState(false);
  const [newDiscussion, setNewDiscussion] = useState({
    title: '',
    content: '',
    category: 'General'
  });
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [newComments, setNewComments] = useState<{ [key: string]: string }>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [monthlyStats, setMonthlyStats] = useState({
    discussions: 0,
    activeUsers: 0,
    engagement: 0
  });
  const [editingDiscussion, setEditingDiscussion] = useState<string | null>(null);
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editDiscussionData, setEditDiscussionData] = useState({
    title: '',
    content: '',
    category: ''
  });
  const [editCommentData, setEditCommentData] = useState<{ [key: string]: string }>({});

  const calculateContributorsAndStats = (discussions: any[], comments: any[]) => {
    // Calculate contributors
    const userStats: { [userId: string]: any } = {};

    // Count discussions per user
    discussions.forEach(discussion => {
      if (!userStats[discussion.authorId]) {
        userStats[discussion.authorId] = {
          userId: discussion.authorId,
          userName: discussion.authorName,
          avatar: discussion.authorAvatar,
          posts: 0,
          comments: 0,
          likesReceived: 0,
          rank: '',
          score: 0
        };
      }
      userStats[discussion.authorId].posts++;
      userStats[discussion.authorId].likesReceived += discussion.likes;
    });

    // Count comments per user
    comments.forEach(comment => {
      if (!userStats[comment.authorId]) {
        userStats[comment.authorId] = {
          userId: comment.authorId,
          userName: comment.authorName,
          avatar: comment.authorAvatar,
          posts: 0,
          comments: 0,
          likesReceived: 0,
          rank: '',
          score: 0
        };
      }
      userStats[comment.authorId].comments++;
      userStats[comment.authorId].likesReceived += comment.likes;
    });

    // Calculate scores and assign ranks
    const statsArray = Object.values(userStats).map((stat: any) => ({
      ...stat,
      score: stat.posts * 3 + stat.comments * 1 + stat.likesReceived * 0.5
    }));

    statsArray.sort((a: any, b: any) => b.score - a.score);

    // Assign ranks
    statsArray.forEach((stat: any, index: number) => {
      if (index === 0) stat.rank = 'Expert';
      else if (index === 1) stat.rank = 'Mentor';
      else if (index === 2) stat.rank = 'Helper';
      else if (index < 5) stat.rank = 'Contributor';
      else stat.rank = 'Rising Star';
    });

    setTopContributors(statsArray.slice(0, 10));

    // Calculate monthly stats
    const now = Date.now();
    const thirtyDaysAgo = now - (30 * 24 * 60 * 60 * 1000);
    const monthlyDiscussions = discussions.filter(d => d.createdAt > thirtyDaysAgo);
    const monthlyComments = comments.filter(c => c.createdAt > thirtyDaysAgo);
    const uniqueUsers = new Set([
      ...monthlyDiscussions.map(d => d.authorId),
      ...monthlyDiscussions.flatMap(d => d.likedBy || []),
      ...monthlyComments.map(c => c.authorId),
      ...monthlyComments.flatMap(c => c.likedBy || [])
    ]);
    
    // Calculate total engagement including discussion likes, comment count, and comment likes
    const discussionEngagement = monthlyDiscussions.reduce((sum, d) => sum + d.likes + d.commentCount, 0);
    const commentLikes = monthlyComments.reduce((sum, c) => sum + c.likes, 0);
    const totalEngagement = discussionEngagement + commentLikes;
    
    setMonthlyStats({
      discussions: monthlyDiscussions.length,
      activeUsers: uniqueUsers.size,
      engagement: totalEngagement
    });
  };

  useEffect(() => {
    // Initial load
    loadData();
  }, []);

  useEffect(() => {
    // Subscribe to real-time updates with current sortBy
    const unsubscribeDiscussions = subscribeToDiscussions(sortBy, (updatedDiscussions) => {
      setDiscussions(updatedDiscussions);
    });

    const unsubscribeComments = subscribeToAllComments((updatedComments) => {
      setComments(updatedComments);
    });

    return () => {
      unsubscribeDiscussions();
      unsubscribeComments();
    };
  }, [sortBy]);

  // Sort discussions immediately when sortBy changes
  useEffect(() => {
    setDiscussions(prevDiscussions => {
      const sorted = [...prevDiscussions];
      const now = Date.now();

      sorted.forEach(discussion => {
        const ageInHours = (now - discussion.createdAt) / (1000 * 60 * 60);
        discussion.score = calculateDiscussionScore(discussion, ageInHours);
      });

      switch (sortBy) {
        case 'new':
          return sorted.sort((a, b) => b.createdAt - a.createdAt);
        case 'top':
          return sorted.sort((a, b) => b.likes - a.likes);
        case 'hot':
          return sorted.sort((a, b) => (b.score || 0) - (a.score || 0));
        case 'rising':
          return sorted
            .filter(d => (now - d.createdAt) < 24 * 60 * 60 * 1000)
            .sort((a, b) => b.likes - a.likes);
        default:
          return sorted;
      }
    });
  }, [sortBy]);

  // Recalculate stats whenever discussions or comments change
  useEffect(() => {
    if (discussions.length > 0 || comments.length > 0) {
      calculateContributorsAndStats(discussions, comments);
    }
  }, [discussions, comments]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [discussionsData, commentsData] = await Promise.all([
        getAllDiscussions(sortBy),
        getAllComments()
      ]);
      setDiscussions(discussionsData);
      setComments(commentsData);
      
      calculateContributorsAndStats(discussionsData, commentsData);
    } catch (error) {
      console.error('Error loading community data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDiscussion = async () => {
    if (!user || !newDiscussion.title.trim() || !newDiscussion.content.trim()) return;

    try {
      await createDiscussion({
        ...newDiscussion,
        authorId: user.uid,
        authorName: user.displayName || user.email || 'Anonymous',
        authorAvatar: user.photoURL || undefined,
        tags: []
      });
      setNewDiscussion({ title: '', content: '', category: 'General' });
      setShowNewDiscussion(false);
    } catch (error) {
      console.error('Error creating discussion:', error);
    }
  };

  const handleLikeDiscussion = async (discussionId: string) => {
    if (!user) return;
    try {
      await likeDiscussion(discussionId, user.uid);
    } catch (error) {
      console.error('Error liking discussion:', error);
    }
  };

  const handleCreateComment = async (discussionId: string) => {
    if (!user || !newComments[discussionId]?.trim()) return;

    try {
      await createComment({
        discussionId,
        content: newComments[discussionId],
        authorId: user.uid,
        authorName: user.displayName || user.email || 'Anonymous',
        authorAvatar: user.photoURL || undefined
      });
      setNewComments(prev => ({ ...prev, [discussionId]: '' }));
    } catch (error) {
      console.error('Error creating comment:', error);
    }
  };

  const handleLikeComment = async (commentId: string) => {
    if (!user) return;
    try {
      await likeComment(commentId, user.uid);
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const handleEditDiscussion = (discussion: Discussion) => {
    setEditingDiscussion(discussion.id);
    setEditDiscussionData({
      title: discussion.title,
      content: discussion.content,
      category: discussion.category
    });
  };

  const handleSaveDiscussionEdit = async () => {
    if (!editingDiscussion || !editDiscussionData.title.trim() || !editDiscussionData.content.trim()) return;

    try {
      await updateDiscussion(editingDiscussion, {
        title: editDiscussionData.title.trim(),
        content: editDiscussionData.content.trim(),
        category: editDiscussionData.category
      });
      setEditingDiscussion(null);
      setEditDiscussionData({ title: '', content: '', category: '' });
    } catch (error) {
      console.error('Error updating discussion:', error);
    }
  };

  const handleCancelDiscussionEdit = () => {
    setEditingDiscussion(null);
    setEditDiscussionData({ title: '', content: '', category: '' });
  };

  const handleEditComment = (comment: Comment) => {
    setEditingComment(comment.id);
    setEditCommentData(prev => ({ ...prev, [comment.id]: comment.content }));
  };

  const handleSaveCommentEdit = async (commentId: string) => {
    if (!editCommentData[commentId]?.trim()) return;

    try {
      await updateComment(commentId, {
        content: editCommentData[commentId].trim()
      });
      setEditingComment(null);
      setEditCommentData(prev => ({ ...prev, [commentId]: '' }));
    } catch (error) {
      console.error('Error updating comment:', error);
    }
  };

  const handleCancelCommentEdit = () => {
    setEditingComment(null);
    setEditCommentData({});
  };

  const handleDeleteDiscussion = async (discussionId: string) => {
    if (!confirm('Are you sure you want to delete this discussion? This action cannot be undone.')) return;

    try {
      await deleteDiscussion(discussionId);
    } catch (error) {
      console.error('Error deleting discussion:', error);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment? This action cannot be undone.')) return;

    try {
      await deleteComment(commentId);
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  const toggleComments = async (discussionId: string) => {
    const newExpanded = new Set(expandedComments);
    if (newExpanded.has(discussionId)) {
      newExpanded.delete(discussionId);
    } else {
      newExpanded.add(discussionId);
    }
    setExpandedComments(newExpanded);
  };

  const filteredDiscussions = discussions.filter(discussion =>
    discussion.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    discussion.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    discussion.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading community...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <section className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl mb-2 text-foreground">Community</h1>
              <p className="text-muted-foreground">
                Connect with fellow economics students, share knowledge, and participate in discussions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
                />
              </div>
              {user && (
                <Dialog open={showNewDiscussion} onOpenChange={setShowNewDiscussion}>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <Plus className="size-4" />
                      <span>New Discussion</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Start a New Discussion</DialogTitle>
                      <DialogDescription>
                        Share your thoughts, ask questions, or start a discussion with the community.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Title</label>
                        <input
                          type="text"
                          placeholder="Discussion title..."
                          value={newDiscussion.title}
                          onChange={(e) => setNewDiscussion(prev => ({ ...prev, title: e.target.value }))}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Category</label>
                        <select
                          value={newDiscussion.category}
                          onChange={(e) => setNewDiscussion(prev => ({ ...prev, category: e.target.value }))}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                          <option value="General">General</option>
                          <option value="Microeconomics">Microeconomics</option>
                          <option value="Macroeconomics">Macroeconomics</option>
                          <option value="International Trade">International Trade</option>
                          <option value="Game Theory">Game Theory</option>
                          <option value="Econometrics">Econometrics</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Content</label>
                        <textarea
                          placeholder="Share your thoughts, ask questions, or start a discussion..."
                          value={newDiscussion.content}
                          onChange={(e) => setNewDiscussion(prev => ({ ...prev, content: e.target.value }))}
                          rows={6}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setShowNewDiscussion(false)}>
                          Cancel
                        </Button>
                        <Button
                          onClick={handleCreateDiscussion}
                          disabled={!newDiscussion.title.trim() || !newDiscussion.content.trim()}
                        >
                          Post Discussion
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center mb-2">
                <MessageCircle className="size-5 text-muted-foreground mr-2" />
                <div className="text-2xl font-bold text-foreground">{discussions.length}</div>
              </div>
              <div className="text-sm text-muted-foreground font-medium">Total Discussions</div>
              <div className="text-xs text-muted-foreground mt-1">+{monthlyStats.discussions} this month</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center mb-2">
                <Users className="size-5 text-muted-foreground mr-2" />
                <div className="text-2xl font-bold text-foreground">
                  {discussions.reduce((sum, d) => sum + d.commentCount, 0)}
                </div>
              </div>
              <div className="text-sm text-muted-foreground font-medium">Total Comments</div>
              <div className="text-xs text-muted-foreground mt-1">Active engagement</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center mb-2">
                <Activity className="size-5 text-muted-foreground mr-2" />
                <div className="text-2xl font-bold text-foreground">{monthlyStats.activeUsers}</div>
              </div>
              <div className="text-sm text-muted-foreground font-medium">Monthly Active Users</div>
              <div className="text-xs text-muted-foreground mt-1">Community growth</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="size-5 text-muted-foreground mr-2" />
                <div className="text-2xl font-bold text-foreground">{monthlyStats.engagement}</div>
              </div>
              <div className="text-sm text-muted-foreground font-medium">Monthly Engagement</div>
              <div className="text-xs text-muted-foreground mt-1">Likes + comments</div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Sort Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSortBy('new')}
                  className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm ${
                    sortBy === 'new' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent'
                  }`}
                >
                  <Clock className="size-3" />
                  New
                </button>
                <button
                  onClick={() => setSortBy('top')}
                  className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm ${
                    sortBy === 'top' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent'
                  }`}
                >
                  <ArrowUp className="size-3" />
                  Top
                </button>
                <button
                  onClick={() => setSortBy('hot')}
                  className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm ${
                    sortBy === 'hot' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent'
                  }`}
                >
                  <Flame className="size-3" />
                  Hot
                </button>
                <button
                  onClick={() => setSortBy('rising')}
                  className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm ${
                    sortBy === 'rising' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent'
                  }`}
                >
                  <TrendingUp className="size-3" />
                  Rising
                </button>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <button className="text-primary hover:underline text-sm">
                    Community Guidelines
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Community Guidelines</DialogTitle>
                    <DialogDescription>
                      Help us maintain a positive and productive learning environment.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>• Be respectful and constructive in all interactions</p>
                    <p>• Stay on topic and contribute meaningfully to economics discussions</p>
                    <p>• No spam, harassment, or inappropriate content</p>
                    <p>• Cite sources when sharing information or data</p>
                    <p>• Help others learn and grow in their economics journey</p>
                    <p>• Report any violations to maintain a positive community</p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Discussions */}
            <section className="space-y-4">
              {filteredDiscussions.map((discussion) => (
                <DiscussionCard
                  key={discussion.id}
                  discussion={discussion}
                  user={user}
                  onLike={handleLikeDiscussion}
                  onToggleComments={toggleComments}
                  expandedComments={expandedComments.has(discussion.id)}
                  newComment={newComments[discussion.id] || ''}
                  onNewCommentChange={(value) => setNewComments(prev => ({ ...prev, [discussion.id]: value }))}
                  onCreateComment={handleCreateComment}
                  onLikeComment={handleLikeComment}
                  formatTimeAgo={formatTimeAgo}
                  editingDiscussion={editingDiscussion}
                  onEditDiscussion={handleEditDiscussion}
                  onSaveDiscussionEdit={handleSaveDiscussionEdit}
                  onCancelDiscussionEdit={handleCancelDiscussionEdit}
                  editDiscussionData={editDiscussionData}
                  onEditDiscussionDataChange={setEditDiscussionData}
                  editingComment={editingComment}
                  onEditComment={handleEditComment}
                  onSaveCommentEdit={handleSaveCommentEdit}
                  onCancelCommentEdit={handleCancelCommentEdit}
                  editCommentData={editCommentData}
                  onEditCommentDataChange={(commentId, value) => setEditCommentData(prev => ({ ...prev, [commentId]: value }))}
                  onDeleteDiscussion={handleDeleteDiscussion}
                  onDeleteComment={handleDeleteComment}
                />
              ))}
              {filteredDiscussions.length === 0 && (
                <div className="text-center py-12">
                  <MessageCircle className="size-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No discussions found. Be the first to start one!</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Contributors */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                <Award className="size-5 text-muted-foreground" />
                Top Contributors
              </h3>
              <div className="space-y-4">
                {topContributors.map((contributor, index) => {
                  const rankColors = {
                    'Expert': 'from-blue-100 to-blue-200',
                    'Mentor': 'from-purple-100 to-purple-200',
                    'Helper': 'from-blue-100 to-blue-200',
                    'Contributor': 'from-green-100 to-green-200',
                    'Rising Star': 'from-gray-100 to-gray-200'
                  };
                  
                  const rankIcons = {
                    'Expert': Star,
                    'Mentor': Award,
                    'Helper': Zap,
                    'Contributor': TrendingUp,
                    'Rising Star': Target
                  };
                  
                  const RankIcon = rankIcons[contributor.rank as keyof typeof rankIcons] || Star;
                  const maxScore = topContributors[0]?.score || 1;
                  const progressValue = (contributor.score / maxScore) * 100;
                  
                  return (
                    <div key={contributor.userId} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-shrink-0">
                        <div className={`w-10 h-10 bg-gradient-to-br ${rankColors[contributor.rank as keyof typeof rankColors] || 'from-gray-100 to-gray-200'} text-foreground rounded-full flex items-center justify-center font-semibold relative`}>
                          {(!shouldFilterAvatar(contributor.avatar) && contributor.avatar) || contributor.userName.charAt(0).toUpperCase()}
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-background rounded-full flex items-center justify-center">
                            <RankIcon className="size-2.5 text-muted-foreground" />
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-foreground truncate">{contributor.userName}</p>
                          <span className={`px-2 py-0.5 bg-gradient-to-r ${rankColors[contributor.rank as keyof typeof rankColors] || 'from-gray-100 to-gray-200'} text-foreground text-xs rounded-full font-medium`}>
                            {contributor.rank}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="size-3" />
                            {contributor.posts} posts
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="size-3" />
                            {contributor.comments} comments
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="size-3" />
                            {contributor.likesReceived} likes
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={progressValue} className="flex-1 h-1.5" />
                          <span className="text-xs text-muted-foreground font-medium">
                            {Math.round(contributor.score)} pts
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {topContributors.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Award className="size-8 mx-auto mb-2 opacity-50" />
                  <p>No contributors yet. Be the first to post!</p>
                </div>
              )}
            </section>

            {/* Quick Actions */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                <Zap className="size-5 text-muted-foreground" />
                Quick Actions
              </h3>
              <div className="space-y-3">
                {user ? (
                  <>
                    <Dialog>
                      <DialogTrigger asChild>
                        <button className="w-full text-left px-4 py-3 bg-card hover:bg-muted border border-border rounded-lg transition-all group">
                          <div className="flex items-center gap-3">
                            <BarChart3 className="size-5 text-muted-foreground" />
                            <div>
                              <div className="font-medium text-foreground">View Analytics</div>
                              <div className="text-xs text-muted-foreground">See community insights</div>
                            </div>
                          </div>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Community Analytics</DialogTitle>
                          <DialogDescription>
                            Insights into community activity and engagement
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-card border border-border p-4 rounded-lg">
                              <div className="text-2xl font-bold text-foreground">{discussions.length}</div>
                              <div className="text-sm text-muted-foreground">Total Discussions</div>
                            </div>
                            <div className="bg-card border border-border p-4 rounded-lg">
                              <div className="text-2xl font-bold text-foreground">{monthlyStats.activeUsers}</div>
                              <div className="text-sm text-muted-foreground">Active This Month</div>
                            </div>
                          </div>
                          <div className="bg-card border border-border p-4 rounded-lg">
                            <div className="text-xl font-bold text-foreground">{monthlyStats.engagement}</div>
                            <div className="text-sm text-muted-foreground">Monthly Engagement Score</div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <button className="w-full text-left px-4 py-3 bg-card hover:bg-muted border border-border rounded-lg transition-all group">
                      <div className="flex items-center gap-3">
                        <Eye className="size-5 text-muted-foreground" />
                        <div>
                          <div className="font-medium text-foreground">My Activity</div>
                          <div className="text-xs text-muted-foreground">View your posts & comments</div>
                        </div>
                      </div>
                    </button>

                    <button className="w-full text-left px-4 py-3 bg-card hover:bg-muted border border-border rounded-lg transition-all group">
                      <div className="flex items-center gap-3">
                        <BookOpen className="size-5 text-muted-foreground" />
                        <div>
                          <div className="font-medium text-foreground">Browse Topics</div>
                          <div className="text-xs text-muted-foreground">Explore by category</div>
                        </div>
                      </div>
                    </button>

                    <button className="w-full text-left px-4 py-3 bg-card hover:bg-muted border border-border rounded-lg transition-all group">
                      <div className="flex items-center gap-3">
                        <Calendar className="size-5 text-muted-foreground" />
                        <div>
                          <div className="font-medium text-foreground">Recent Activity</div>
                          <div className="text-xs text-muted-foreground">Latest discussions</div>
                        </div>
                      </div>
                    </button>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <User className="size-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-3">
                      Sign in to access community features
                    </p>
                    <Button size="sm">Sign In</Button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

// Discussion Card Component
function DiscussionCard({
  discussion,
  user,
  onLike,
  onToggleComments,
  expandedComments,
  newComment,
  onNewCommentChange,
  onCreateComment,
  onLikeComment,
  formatTimeAgo,
  editingDiscussion,
  onEditDiscussion,
  onSaveDiscussionEdit,
  onCancelDiscussionEdit,
  editDiscussionData,
  onEditDiscussionDataChange,
  editingComment,
  onEditComment,
  onSaveCommentEdit,
  onCancelCommentEdit,
  editCommentData,
  onEditCommentDataChange,
  onDeleteDiscussion,
  onDeleteComment
}: {
  discussion: Discussion;
  user: any;
  onLike: (id: string) => void;
  onToggleComments: (id: string) => void;
  expandedComments: boolean;
  newComment: string;
  onNewCommentChange: (value: string) => void;
  onCreateComment: (discussionId: string) => void;
  onLikeComment: (commentId: string) => void;
  formatTimeAgo: (timestamp: number) => string;
  editingDiscussion: string | null;
  onEditDiscussion: (discussion: Discussion) => void;
  onSaveDiscussionEdit: () => void;
  onCancelDiscussionEdit: () => void;
  editDiscussionData: { title: string; content: string; category: string };
  onEditDiscussionDataChange: (data: { title: string; content: string; category: string }) => void;
  editingComment: string | null;
  onEditComment: (comment: Comment) => void;
  onSaveCommentEdit: (commentId: string) => void;
  onCancelCommentEdit: () => void;
  editCommentData: { [key: string]: string };
  onEditCommentDataChange: (commentId: string, value: string) => void;
  onDeleteDiscussion: (discussionId: string) => void;
  onDeleteComment: (commentId: string) => void;
}) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    if (expandedComments) {
      setLoadingComments(true);
      // Load initial comments
      getCommentsByDiscussionId(discussion.id).then(commentsData => {
        setComments(commentsData);
        setLoadingComments(false);
      }).catch(error => {
        console.error('Error loading comments:', error);
        setLoadingComments(false);
      });

      // Subscribe to real-time updates
      unsubscribe = subscribeToComments(discussion.id, (updatedComments) => {
        setComments(updatedComments);
      });
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [expandedComments, discussion.id]);

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-200 hover:border-primary/20 group">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-primary/20 text-primary rounded-full flex items-center justify-center font-semibold border border-primary/10">
            {(!shouldFilterAvatar(discussion.authorAvatar) && discussion.authorAvatar) || discussion.authorName.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              {editingDiscussion === discussion.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editDiscussionData.title}
                    onChange={(e) => onEditDiscussionDataChange({ ...editDiscussionData, title: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-xl font-semibold shadow-sm"
                    placeholder="Discussion title..."
                  />
                  <select
                    value={editDiscussionData.category}
                    onChange={(e) => onEditDiscussionDataChange({ ...editDiscussionData, category: e.target.value })}
                    className="px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm shadow-sm"
                  >
                    <option value="General">General</option>
                    <option value="Microeconomics">Microeconomics</option>
                    <option value="Macroeconomics">Macroeconomics</option>
                    <option value="International Trade">International Trade</option>
                    <option value="Game Theory">Game Theory</option>
                    <option value="Econometrics">Econometrics</option>
                  </select>
                </div>
              ) : (
                <h3 className="text-xl font-semibold text-foreground hover:text-primary cursor-pointer transition-colors line-clamp-2">
                  {discussion.title}
                </h3>
              )}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2 flex-wrap">
                <span className="font-medium">{discussion.authorName}</span>
                <span>•</span>
                <span>{formatTimeAgo(discussion.createdAt)}</span>
                {discussion.contentUpdatedAt && discussion.contentUpdatedAt > discussion.createdAt + 1000 && ( // Only show edited if content was updated more than 1 second after creation
                  <>
                    <span>•</span>
                    <span className="text-xs">edited {formatTimeAgo(discussion.contentUpdatedAt)}</span>
                  </>
                )}
                <span>•</span>
                <span className="px-2 py-1 bg-muted rounded-md text-xs font-medium">{discussion.category}</span>
                {discussion.isHot && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-orange-500 font-medium">
                      <Flame className="size-3.5" />
                      Hot
                    </span>
                  </>
                )}
              </div>
            </div>
            {user && user.uid === discussion.authorId && (
              <div className="flex items-center gap-1 ml-2">
                {editingDiscussion === discussion.id ? (
                  <>
                    <button
                      onClick={onSaveDiscussionEdit}
                      disabled={!editDiscussionData.title.trim() || !editDiscussionData.content.trim()}
                      className="p-1.5 hover:bg-green-100 text-green-600 rounded-lg transition-colors disabled:opacity-50"
                      title="Save changes"
                    >
                      <Check className="size-4" />
                    </button>
                    <button
                      onClick={onCancelDiscussionEdit}
                      className="p-1.5 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors"
                      title="Cancel editing"
                    >
                      <X className="size-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => onEditDiscussion(discussion)}
                      className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Edit discussion"
                    >
                      <Edit className="size-4" />
                    </button>
                    <button
                      onClick={() => onDeleteDiscussion(discussion.id)}
                      className="p-1.5 hover:bg-red-100 text-red-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete discussion"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {editingDiscussion === discussion.id ? (
            <div className="mb-4">
              <textarea
                value={editDiscussionData.content}
                onChange={(e) => onEditDiscussionDataChange({ ...editDiscussionData, content: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none shadow-sm"
                placeholder="Share your thoughts..."
              />
            </div>
          ) : (
            <div className="text-muted-foreground mb-4 leading-relaxed whitespace-pre-wrap">
              {discussion.content}
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-6">
              <button
                onClick={() => onLike(discussion.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                  discussion.likedBy?.includes(user?.uid)
                    ? 'text-red-500 bg-red-50 hover:bg-red-100'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Heart className={`size-4 ${discussion.likedBy?.includes(user?.uid) ? 'fill-current' : ''}`} />
                <span className="font-medium">{discussion.likes}</span>
              </button>
              <button
                onClick={() => onToggleComments(discussion.id)}
                className="flex items-center gap-2 px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all"
              >
                <MessageSquare className="size-4" />
                <span className="font-medium">{discussion.commentCount} comments</span>
                {expandedComments ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              </button>
            </div>
          </div>

          {/* Comments Section */}
          {expandedComments && (
            <div className="mt-6 border-t border-border pt-4">
              {loadingComments ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                </div>
              ) : (
                <>
                  {/* Existing Comments */}
                  <div className="space-y-4 mb-6">
                    {comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3 p-3 rounded-lg bg-muted/30 border border-border/50 group">
                        <div className="w-8 h-8 bg-gradient-to-br from-muted to-muted-foreground/20 text-foreground rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                          {(!shouldFilterAvatar(comment.authorAvatar) && comment.authorAvatar) || comment.authorName.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-foreground">{comment.authorName}</span>
                              <span className="text-xs text-muted-foreground">{formatTimeAgo(comment.createdAt)}</span>
                              {comment.contentUpdatedAt && comment.contentUpdatedAt > comment.createdAt + 1000 && (
                                <span className="text-xs text-muted-foreground">• edited {formatTimeAgo(comment.contentUpdatedAt)}</span>
                              )}
                            </div>
                            {user && user.uid === comment.authorId && (
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                {editingComment === comment.id ? (
                                  <>
                                    <button
                                      onClick={() => onSaveCommentEdit(comment.id)}
                                      disabled={!editCommentData[comment.id]?.trim()}
                                      className="p-1 hover:bg-green-100 text-green-600 rounded transition-colors disabled:opacity-50"
                                      title="Save changes"
                                    >
                                      <Check className="size-3" />
                                    </button>
                                    <button
                                      onClick={onCancelCommentEdit}
                                      className="p-1 hover:bg-gray-100 text-gray-600 rounded transition-colors"
                                      title="Cancel editing"
                                    >
                                      <X className="size-3" />
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => onEditComment(comment)}
                                      className="p-1 hover:bg-blue-100 text-blue-600 rounded transition-colors"
                                      title="Edit comment"
                                    >
                                      <Edit className="size-3" />
                                    </button>
                                    <button
                                      onClick={() => onDeleteComment(comment.id)}
                                      className="p-1 hover:bg-red-100 text-red-600 rounded transition-colors"
                                      title="Delete comment"
                                    >
                                      <Trash2 className="size-3" />
                                    </button>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                          {editingComment === comment.id ? (
                            <textarea
                              value={editCommentData[comment.id] || ''}
                              onChange={(e) => onEditCommentDataChange(comment.id, e.target.value)}
                              rows={2}
                              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none shadow-sm"
                              placeholder="Edit your comment..."
                            />
                          ) : (
                            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{comment.content}</p>
                          )}
                          <button
                            onClick={() => onLikeComment(comment.id)}
                            className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs transition-all ${
                              comment.likedBy?.includes(user?.uid)
                                ? 'text-red-500 bg-red-50 hover:bg-red-100'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            }`}
                          >
                            <Heart className={`size-3 ${comment.likedBy?.includes(user?.uid) ? 'fill-current' : ''}`} />
                            <span className="font-medium">{comment.likes}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Comment */}
                  {user && (
                    <div className="flex gap-3 p-4 bg-muted/20 rounded-lg border border-border">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-primary/20 text-primary rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {user.photoURL && !shouldFilterAvatar(user.photoURL) ? (
                          <img src={user.photoURL} alt="" className="w-full h-full rounded-full" />
                        ) : (
                          (user.displayName || user.email || 'U').charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Add a comment..."
                            value={newComment}
                            onChange={(e) => onNewCommentChange(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && onCreateComment(discussion.id)}
                            className="flex-1 px-3 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                          <Button
                            onClick={() => onCreateComment(discussion.id)}
                            disabled={!newComment.trim()}
                            size="sm"
                          >
                            <Send className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}