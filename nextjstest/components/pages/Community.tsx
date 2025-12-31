'use client';

import { Header } from '@/components/Header';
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
  Bookmark,
  Plus,
  Star
} from 'lucide-react';

export default function Community() {
  const discussions = [
    {
      id: 1,
      title: "Understanding Elasticity in Microeconomics",
      author: "Alex Chen",
      avatar: "AC",
      time: "2 hours ago",
      replies: 24,
      likes: 18,
      category: "Microeconomics",
      isHot: true,
      preview: "Can someone explain the difference between price elasticity of demand and income elasticity? I'm having trouble with the calculations..."
    },
    {
      id: 2,
      title: "Macro Policy During COVID-19",
      author: "Sarah Johnson",
      avatar: "SJ",
      time: "4 hours ago",
      replies: 31,
      likes: 45,
      category: "Macroeconomics",
      isHot: true,
      preview: "Let's discuss how different countries handled monetary and fiscal policy during the pandemic. What worked and what didn't?"
    },
    {
      id: 3,
      title: "Game Theory Applications in Business",
      author: "Mike Rodriguez",
      avatar: "MR",
      time: "6 hours ago",
      replies: 12,
      likes: 8,
      category: "Game Theory",
      isHot: false,
      preview: "Are there any real-world examples of game theory being used in business strategy? I'd love to see some case studies."
    },
    {
      id: 4,
      title: "International Trade Barriers",
      author: "Emma Wilson",
      avatar: "EW",
      time: "1 day ago",
      replies: 19,
      likes: 22,
      category: "International Trade",
      isHot: false,
      preview: "What are the main arguments for and against trade barriers? How do they affect developing countries?"
    },
    {
      id: 5,
      title: "Econometrics Study Group Formation",
      author: "David Kim",
      avatar: "DK",
      time: "1 day ago",
      replies: 8,
      likes: 15,
      category: "Econometrics",
      isHot: false,
      preview: "Anyone interested in forming a study group for the upcoming econometrics exam? We could meet virtually twice a week."
    }
  ];

  const studyGroups = [
    {
      name: "Macro Masters",
      members: 28,
      topic: "Macroeconomics",
      nextMeeting: "Tomorrow 3 PM",
      description: "Weekly discussions on macroeconomic theory and current events."
    },
    {
      name: "Micro Study Circle",
      members: 15,
      topic: "Microeconomics",
      nextMeeting: "Friday 7 PM",
      description: "Focused on problem sets and concept clarification."
    },
    {
      name: "Trade Theory Group",
      members: 22,
      topic: "International Trade",
      nextMeeting: "Next Monday 5 PM",
      description: "Exploring trade models and real-world applications."
    }
  ];

  const topContributors = [
    { name: "Sarah Johnson", posts: 156, avatar: "SJ", badge: "Expert" },
    { name: "Alex Chen", posts: 134, avatar: "AC", badge: "Mentor" },
    { name: "Mike Rodriguez", posts: 98, avatar: "MR", badge: "Helper" },
    { name: "Emma Wilson", posts: 87, avatar: "EW", badge: "Contributor" },
    { name: "David Kim", posts: 76, avatar: "DK", badge: "Rising Star" }
  ];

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
                Connect with fellow economics students, join study groups, and participate in discussions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search discussions..."
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                <Plus className="size-4" />
                <span>New Discussion</span>
              </button>
            </div>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">2.1k</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">847</div>
              <div className="text-sm text-muted-foreground">Discussions</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">156</div>
              <div className="text-sm text-muted-foreground">Study Groups</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-foreground">4.8k</div>
              <div className="text-sm text-muted-foreground">Monthly Posts</div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Discussions */}
            <section className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-foreground">Recent Discussions</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                  <Filter className="size-4" />
                  <span>Filter</span>
                </button>
              </div>

              <div className="space-y-4">
                {discussions.map((discussion) => (
                  <div key={discussion.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                          {discussion.avatar}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-foreground hover:text-primary cursor-pointer">
                              {discussion.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                              <span>by {discussion.author}</span>
                              <span>•</span>
                              <span>{discussion.time}</span>
                              <span>•</span>
                              <span className="px-2 py-1 bg-muted rounded text-xs">{discussion.category}</span>
                              {discussion.isHot && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center gap-1 text-orange-600">
                                    <TrendingUp className="size-3" />
                                    Hot
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                            <Bookmark className="size-4 text-muted-foreground" />
                          </button>
                        </div>

                        <p className="text-muted-foreground mb-4">{discussion.preview}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                              <ThumbsUp className="size-4" />
                              <span>{discussion.likes}</span>
                            </button>
                            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                              <MessageSquare className="size-4" />
                              <span>{discussion.replies} replies</span>
                            </button>
                          </div>
                          <button className="text-primary hover:underline text-sm">
                            Join Discussion
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Study Groups */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Active Study Groups</h3>
              <div className="space-y-4">
                {studyGroups.map((group, index) => (
                  <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                        {group.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{group.name}</h4>
                        <p className="text-sm text-muted-foreground">{group.members} members</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{group.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="size-3" />
                      <span>Next: {group.nextMeeting}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                Join a Study Group
              </button>
            </section>

            {/* Top Contributors */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Top Contributors</h3>
              <div className="space-y-3">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-muted text-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                      {contributor.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground">{contributor.name}</p>
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                          {contributor.badge}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{contributor.posts} posts</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Actions */}
            <section className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                  Start a Discussion
                </button>
                <button className="w-full text-left px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                  Create Study Group
                </button>
                <button className="w-full text-left px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                  Find Study Partners
                </button>
                <button className="w-full text-left px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
                  Browse Topics
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
