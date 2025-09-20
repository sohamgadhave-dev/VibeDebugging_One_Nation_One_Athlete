import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChartLine, Users, GraduationCap, Coins, ArrowRight, TrainTrack, Presentation, Compass } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();
  const features = [
    {
      icon: ChartLine,
      title: "AI Performance",
      description: "Advanced analytics and personalized training recommendations",
      gradient: "from-primary to-blue-500"
    },
    {
      icon: Users,
      title: "Inclusive Access",
      description: "Adaptive training for athletes of all abilities and backgrounds",
      gradient: "from-secondary to-green-500"
    },
    {
      icon: GraduationCap,
      title: "Career Growth",
      description: "Scholarships, sponsorships, and mentorship opportunities",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Coins,
      title: "Financial Support",
      description: "Smart financial planning and funding opportunities",
      gradient: "from-yellow-500 to-orange-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="parallax-bg min-h-screen flex items-center justify-center relative overflow-hidden" data-testid="home-page">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, 20, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Hero Content */}
        <motion.div 
          className="space-y-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="space-y-4" variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight" data-testid="hero-title">
              <span className="gradient-text">One Nation,</span><br />
              <span className="text-foreground">One Athlete</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto" data-testid="hero-description">
              Empowering Every Talent with AI-Powered Performance Analytics, Inclusive Training, and Career Opportunities
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={itemVariants}
          >
            <Button
              size="lg"
              className="group bg-gradient-to-r from-primary to-secondary text-primary-foreground px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 neon-glow"
              onClick={() => setLocation('/athlete')}
              data-testid="join-athlete-btn"
            >
              <TrainTrack className="mr-2" size={20} />
              Join as Athlete
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="group glass text-foreground px-8 py-4 rounded-2xl font-semibold hover:bg-primary/10 transition-all duration-300"
              onClick={() => setLocation('/coach')}
              data-testid="join-coach-btn"
            >
              <Presentation className="mr-2" size={20} />
              Join as Coach
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              className="group text-primary hover:text-secondary px-8 py-4 rounded-2xl font-semibold transition-colors"
              onClick={() => setLocation('/community')}
              data-testid="explore-btn"
            >
              <Compass className="mr-2" size={20} />
              Explore Platform
            </Button>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              data-testid={`feature-card-${index}`}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform`}>
                <feature.icon className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid={`feature-title-${index}`}>
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm" data-testid={`feature-description-${index}`}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
