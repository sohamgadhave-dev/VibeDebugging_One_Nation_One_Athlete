export interface Athlete {
  id: string;
  name: string;
  sport: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  medalCount: number;
  streakDays: number;
  riskScore: string;
  riskPercentage: number;
  attendance: number;
  profileImage: string;
}

export interface Coach {
  id: string;
  name: string;
  sport: string;
  experience: number;
  rating: number;
  athletesCoached: number;
  medals: number;
  profileImage: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: "scholarship" | "sponsorship" | "grant";
  amount: number;
  organization: string;
  deadline: string;
  match: number;
  description: string;
  location?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt: string;
}

export interface ForumPost {
  id: string;
  author: string;
  authorImage: string;
  title: string;
  content: string;
  timeAgo: string;
  likes: number;
  replies: number;
  tags: string[];
}

export interface Event {
  id: string;
  title: string;
  sport: string;
  date: string;
  location: string;
  image: string;
  status: "registration-open" | "early-bird" | "full";
  description: string;
}

export const mockAthletes: Athlete[] = [
  {
    id: "1",
    name: "Alex Rodriguez",
    sport: "Track & Field • Sprinter",
    level: 12,
    xp: 2450,
    nextLevelXp: 3000,
    medalCount: 23,
    streakDays: 47,
    riskScore: "Low",
    riskPercentage: 15,
    attendance: 98,
    profileImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=face"
  },
  {
    id: "2",
    name: "Sarah Chen",
    sport: "Swimming • Freestyle",
    level: 15,
    xp: 3890,
    nextLevelXp: 4200,
    medalCount: 31,
    streakDays: 62,
    riskScore: "Low",
    riskPercentage: 12,
    attendance: 98,
    profileImage: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop&crop=face"
  },
  {
    id: "3",
    name: "Marcus Johnson",
    sport: "Basketball • Guard",
    level: 11,
    xp: 2156,
    nextLevelXp: 2500,
    medalCount: 18,
    streakDays: 33,
    riskScore: "Medium",
    riskPercentage: 35,
    attendance: 85,
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
  }
];

export const mockMentors: Coach[] = [
  {
    id: "1",
    name: "Michael Thompson",
    sport: "Former Olympic Sprinter",
    experience: 15,
    rating: 4.9,
    athletesCoached: 50,
    medals: 3,
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
  },
  {
    id: "2",
    name: "Sarah Williams",
    sport: "Swimming Coach & Nutritionist",
    experience: 12,
    rating: 5.0,
    athletesCoached: 45,
    medals: 1,
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
  }
];

export const mockOpportunities: Opportunity[] = [
  {
    id: "1",
    title: "Elite Sports Scholarship",
    type: "scholarship",
    amount: 50000,
    organization: "Stanford University",
    deadline: "March 15, 2024",
    match: 95,
    description: "Full scholarship for outstanding track & field athletes with academic excellence.",
    location: "Stanford University"
  },
  {
    id: "2",
    title: "Nike Performance Sponsorship",
    type: "sponsorship",
    amount: 25000,
    organization: "Nike",
    deadline: "Rolling Applications",
    match: 88,
    description: "Exclusive sponsorship deal for emerging sprinters with proven track record."
  },
  {
    id: "3",
    title: "Youth Development Grant",
    type: "grant",
    amount: 15000,
    organization: "Youth Sports Foundation",
    deadline: "Quarterly Reviews",
    match: 92,
    description: "Financial support for training, coaching, and competition expenses."
  }
];

export const mockLeaderboard: Athlete[] = [
  {
    id: "leader1",
    name: "Emma Rodriguez",
    sport: "Track & Field",
    level: 18,
    xp: 15750,
    nextLevelXp: 16000,
    medalCount: 45,
    streakDays: 89,
    riskScore: "Low",
    riskPercentage: 8,
    attendance: 99,
    profileImage: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=face"
  },
  {
    id: "leader2",
    name: "James Park",
    sport: "Swimming",
    level: 17,
    xp: 14890,
    nextLevelXp: 15200,
    medalCount: 42,
    streakDays: 76,
    riskScore: "Low",
    riskPercentage: 10,
    attendance: 97,
    profileImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=face"
  },
  {
    id: "leader3",
    name: "Maya Johnson",
    sport: "Basketball",
    level: 16,
    xp: 14235,
    nextLevelXp: 14500,
    medalCount: 38,
    streakDays: 65,
    riskScore: "Low",
    riskPercentage: 12,
    attendance: 95,
    profileImage: "https://images.unsplash.com/photo-1546525848-3ce03ca516f6?w=400&h=400&fit=crop&crop=face"
  }
];

export const mockForumPosts: ForumPost[] = [
  {
    id: "1",
    author: "Elena Vasquez",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    title: "Training tips for improving start technique?",
    content: "I've been working on my block starts but still struggling with reaction time. Any experienced sprinters have advice for getting better explosive starts?",
    timeAgo: "2h ago",
    likes: 12,
    replies: 5,
    tags: ["Sprint Team"]
  },
  {
    id: "2",
    author: "Coach Martinez",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    title: "Weekly Motivation: Embrace the Process",
    content: "Remember athletes, every champion was once a beginner. Focus on consistent daily improvements rather than dramatic changes. Small gains compound over time! 💪",
    timeAgo: "4h ago",
    likes: 28,
    replies: 12,
    tags: ["Verified Coach"]
  }
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "State Championship",
    sport: "Track & Field",
    date: "March 15-17, 2024",
    location: "Olympic Stadium, Los Angeles",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=200&fit=crop",
    status: "registration-open",
    description: "Track & Field competition featuring multiple events including sprints, distance, and field events."
  },
  {
    id: "2",
    title: "Regional Swim Meet",
    sport: "Swimming",
    date: "April 8-9, 2024",
    location: "Aquatic Center, San Diego",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop",
    status: "early-bird",
    description: "Competitive swimming event with freestyle, backstroke, and relay races."
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: "1",
    name: "Personal Best",
    description: "100m Sprint - 9.87s",
    icon: "trophy",
    xpReward: 100,
    unlockedAt: "2024-01-15"
  },
  {
    id: "2",
    name: "Consistency Master",
    description: "30 days training streak",
    icon: "star",
    xpReward: 250,
    unlockedAt: "2024-01-10"
  },
  {
    id: "3",
    name: "Speed Demon",
    description: "Personal best in 100m",
    icon: "medal",
    xpReward: 500,
    unlockedAt: "2024-01-20"
  }
];

export const performanceData = [
  { name: 'Jan', speed: 9.9, endurance: 85, strength: 78 },
  { name: 'Feb', speed: 9.8, endurance: 88, strength: 82 },
  { name: 'Mar', speed: 9.7, endurance: 90, strength: 85 },
  { name: 'Apr', speed: 9.6, endurance: 92, strength: 88 },
  { name: 'May', speed: 9.5, endurance: 94, strength: 90 },
  { name: 'Jun', speed: 9.4, endurance: 96, strength: 93 }
];
