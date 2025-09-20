import { useState } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, MessageCircle, Share, Heart, Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import LeaderboardCard from '@/components/LeaderboardCard';
import { mockLeaderboard, mockForumPosts, mockEvents, mockAthletes } from '@/data/mockData';

export default function Community() {
  const [activeTab, setActiveTab] = useState('national');
  const [newPost, setNewPost] = useState('');

  const currentUser = mockAthletes[0]; // Current user for ranking display

  const trendingTopics = [
    { tag: '#nutrition-tips', posts: 24 },
    { tag: '#recovery-methods', posts: 18 },
    { tag: '#mental-training', posts: 15 },
    { tag: '#equipment-reviews', posts: 12 }
  ];

  const getEventStatusColor = (status: string) => {
    switch (status) {
      case 'registration-open':
        return 'bg-primary/20 text-primary';
      case 'early-bird':
        return 'bg-secondary/20 text-secondary';
      case 'full':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted/20 text-muted-foreground';
    }
  };

  const getEventStatusText = (status: string) => {
    switch (status) {
      case 'registration-open':
        return 'Registration Open';
      case 'early-bird':
        return 'Early Bird';
      case 'full':
        return 'Full';
      default:
        return status;
    }
  };

  return (
    <div className="py-20 min-h-screen" data-testid="community-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold gradient-text mb-4">Community & Leaderboards</h2>
          <p className="text-muted-foreground text-lg">Connect, compete, and celebrate achievements together</p>
        </div>

        {/* Leaderboards */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold">Leaderboards</h3>
            <div className="flex space-x-2">
              {['national', 'regional', 'school'].map((tab) => (
                <Button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${
                    activeTab === tab 
                      ? 'bg-primary text-primary-foreground' 
                      : 'glass text-foreground hover:bg-primary/10'
                  }`}
                  data-testid={`leaderboard-tab-${tab}`}
                >
                  {tab}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Performers */}
            <div className="lg:col-span-2">
              <LeaderboardCard />
            </div>

            {/* Your Ranking & Achievements */}
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6 text-center" data-testid="user-ranking">
                <h4 className="font-semibold mb-4">Your Ranking</h4>
                <div className="space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                    #47
                  </div>
                  <div>
                    <div className="text-lg font-semibold">{currentUser.name}</div>
                    <div className="text-sm text-muted-foreground">Track & Field Division</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-primary">8,945 XP</div>
                    <div className="text-xs text-muted-foreground">Total Experience Points</div>
                  </div>
                </div>
              </div>

              {/* Achievement Showcase */}
              <div className="glass-card rounded-2xl p-6" data-testid="recent-achievements">
                <h4 className="font-semibold mb-4">Recent Achievements</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="achievement-badge w-8 h-8 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🏅</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Speed Demon</div>
                      <div className="text-xs text-muted-foreground">Personal best in 100m</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🔥</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Streak Master</div>
                      <div className="text-xs text-muted-foreground">30-day training streak</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Upcoming Events</h3>
          <div className="glass-card rounded-2xl p-6" data-testid="upcoming-events">
            <div className="flex space-x-6 overflow-x-auto pb-4">
              {mockEvents.map((event) => (
                <div 
                  key={event.id}
                  className="min-w-80 bg-muted/30 rounded-xl p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                  data-testid={`event-card-${event.id}`}
                >
                  <div className="mb-3">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold" data-testid={`event-title-${event.id}`}>
                      {event.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {event.description}
                    </p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="mr-2" size={12} />
                      {event.date}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MapPin className="mr-2" size={12} />
                      {event.location}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${getEventStatusColor(event.status)}`}>
                        {getEventStatusText(event.status)}
                      </span>
                      <Button 
                        size="sm"
                        className={`text-xs px-3 py-1 ${
                          event.status === 'registration-open'
                            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                        }`}
                        data-testid={`register-event-${event.id}`}
                      >
                        Register
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Community Forum */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Community Forum</h3>
          <div className="glass-card rounded-2xl p-6" data-testid="community-forum">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Forum Posts */}
              <div className="lg:col-span-2 space-y-4">
                {mockForumPosts.map((post) => (
                  <div 
                    key={post.id}
                    className="forum-post rounded-xl p-4 hover:bg-muted/40 transition-colors cursor-pointer"
                    data-testid={`forum-post-${post.id}`}
                  >
                    <div className="flex items-start space-x-3">
                      <img 
                        src={post.authorImage} 
                        alt={`${post.author} profile`}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-medium">{post.author}</span>
                          <span className="text-xs text-muted-foreground">• {post.timeAgo}</span>
                          {post.tags.map((tag) => (
                            <span 
                              key={tag}
                              className={`text-xs px-2 py-1 rounded-full ${
                                tag === 'Verified Coach' 
                                  ? 'bg-secondary/20 text-secondary'
                                  : 'bg-primary/20 text-primary'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h4 className="font-medium mb-2">{post.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{post.content}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <button 
                            className="flex items-center space-x-1 hover:text-primary transition-colors"
                            data-testid={`like-post-${post.id}`}
                          >
                            {post.author.includes('Coach') ? <Heart size={12} /> : <ThumbsUp size={12} />}
                            <span>{post.likes}</span>
                          </button>
                          <button 
                            className="flex items-center space-x-1 hover:text-primary transition-colors"
                            data-testid={`reply-post-${post.id}`}
                          >
                            <MessageCircle size={12} />
                            <span>{post.replies} replies</span>
                          </button>
                          <button 
                            className="flex items-center space-x-1 hover:text-primary transition-colors"
                            data-testid={`share-post-${post.id}`}
                          >
                            <Share size={12} />
                            <span>Share</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Popular Topics */}
                <div className="glass-card rounded-xl p-4" data-testid="trending-topics">
                  <h4 className="font-semibold mb-3">Trending Topics</h4>
                  <div className="space-y-2">
                    {trendingTopics.map((topic) => (
                      <div key={topic.tag} className="flex items-center justify-between text-sm">
                        <button className="text-primary hover:text-secondary cursor-pointer transition-colors">
                          {topic.tag}
                        </button>
                        <span className="text-muted-foreground">{topic.posts} posts</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Create Post */}
                <div className="glass-card rounded-xl p-4" data-testid="create-post">
                  <h4 className="font-semibold mb-3">Share with Community</h4>
                  <Textarea
                    placeholder="What's on your mind?"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="w-full bg-input border-border resize-none h-20 mb-3"
                    data-testid="new-post-textarea"
                  />
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid="create-post-btn"
                  >
                    <MessageCircle className="mr-2" size={16} />
                    Create Post
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
