import { motion } from 'framer-motion';
import { GraduationCap, Handshake, Award, CheckCircle, Clock, MapPin, Globe, Calendar, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import MentorCard from '@/components/MentorCard';
import { mockOpportunities, mockMentors } from '@/data/mockData';

export default function CareerHub() {
  const getOpportunityIcon = (type: string) => {
    switch (type) {
      case 'scholarship':
        return GraduationCap;
      case 'sponsorship':
        return Handshake;
      case 'grant':
        return Award;
      default:
        return Award;
    }
  };

  const getOpportunityGradient = (type: string) => {
    switch (type) {
      case 'scholarship':
        return 'from-primary to-blue-500';
      case 'sponsorship':
        return 'from-secondary to-green-500';
      case 'grant':
        return 'from-purple-500 to-pink-500';
      default:
        return 'from-primary to-secondary';
    }
  };

  const financialSteps = [
    { id: 1, title: "Emergency Fund Setup", description: "Save 3-6 months of expenses", status: "complete" },
    { id: 2, title: "Equipment Investment Plan", description: "Budget for gear and training tools", status: "progress" },
    { id: 3, title: "Competition Travel Fund", description: "Budget for tournaments and meets", status: "pending" },
    { id: 4, title: "Long-term Career Planning", description: "Post-sport career preparation", status: "pending" }
  ];

  const budgetItems = [
    { category: "Training & Coaching", amount: 2400, percentage: 40, color: "bg-primary" },
    { category: "Equipment & Gear", amount: 1200, percentage: 20, color: "bg-secondary" },
    { category: "Competition & Travel", amount: 1800, percentage: 30, color: "bg-purple-500" },
    { category: "Emergency Fund", amount: 600, percentage: 10, color: "bg-yellow-500" }
  ];

  const handleConnect = (mentorId: string) => {
    console.log('Connect with mentor:', mentorId);
  };

  const handleViewProfile = (mentorId: string) => {
    console.log('View mentor profile:', mentorId);
  };

  return (
    <div className="py-20 bg-muted/20 min-h-screen" data-testid="career-hub">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold gradient-text mb-4">Career & Finance Hub</h2>
          <p className="text-muted-foreground text-lg">Unlock opportunities and secure your athletic future</p>
        </div>

        {/* Scholarship & Sponsorship Opportunities */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Scholarship & Sponsorship Opportunities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockOpportunities.map((opportunity, index) => {
              const Icon = getOpportunityIcon(opportunity.type);
              return (
                <motion.div
                  key={opportunity.id}
                  className="glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  data-testid={`opportunity-card-${opportunity.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${getOpportunityGradient(opportunity.type)} rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform`}>
                      <Icon className="text-white" size={20} />
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">
                        ${opportunity.amount.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {opportunity.type === 'sponsorship' ? '+ Equipment' : 'Per Year'}
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold mb-2" data-testid={`opportunity-title-${opportunity.id}`}>
                    {opportunity.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    {opportunity.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-xs text-muted-foreground">
                      {opportunity.location ? <MapPin className="mr-2" size={12} /> : <Globe className="mr-2" size={12} />}
                      {opportunity.location || 'Global Opportunity'}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="mr-2" size={12} />
                      Deadline: {opportunity.deadline}
                    </div>
                    <div className="flex items-center text-xs">
                      <Star className="mr-2 text-yellow-500" size={12} />
                      <span className={opportunity.type === 'scholarship' ? 'text-primary' : opportunity.type === 'sponsorship' ? 'text-secondary' : 'text-purple-400'}>
                        {opportunity.match}% Match
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full ${
                      opportunity.type === 'scholarship' 
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : opportunity.type === 'sponsorship'
                        ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                        : 'bg-purple-500 text-white hover:bg-purple-600'
                    }`}
                    data-testid={`apply-opportunity-${opportunity.id}`}
                  >
                    {opportunity.type === 'sponsorship' ? 'Learn More' : 'Apply Now'}
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Mentorship Matchmaker */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Find Your Mentor</h3>
          <div className="glass-card rounded-2xl p-6" data-testid="mentorship-section">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">Discover experienced mentors in your field</p>
              <div className="flex space-x-2">
                <Button variant="ghost" size="icon" className="glass hover:bg-primary/10" data-testid="filter-mentors">
                  <Clock size={16} />
                </Button>
                <Button variant="ghost" size="icon" className="glass hover:bg-primary/10" data-testid="search-mentors">
                  <Star size={16} />
                </Button>
              </div>
            </div>

            <div className="flex space-x-6 overflow-x-auto pb-4">
              {mockMentors.map((mentor) => (
                <MentorCard
                  key={mentor.id}
                  mentor={mentor}
                  onConnect={handleConnect}
                  onViewProfile={handleViewProfile}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Financial Planning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Financial Planning Checklist</h3>
          <div className="glass-card rounded-2xl p-6" data-testid="financial-planning">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Planning Checklist */}
              <div className="space-y-4">
                <h4 className="font-semibold mb-4">Your Financial Roadmap</h4>
                {financialSteps.map((step) => (
                  <div key={step.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      step.status === 'complete' 
                        ? 'bg-primary' 
                        : step.status === 'progress'
                        ? 'bg-yellow-500'
                        : 'border-2 border-muted'
                    }`}>
                      {step.status === 'complete' && <CheckCircle className="text-white" size={14} />}
                      {step.status === 'progress' && <Clock className="text-white" size={14} />}
                      {step.status === 'pending' && <div className="w-2 h-2 bg-muted rounded-full"></div>}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{step.title}</div>
                      <div className="text-xs text-muted-foreground">{step.description}</div>
                    </div>
                    <div className={`text-xs ${
                      step.status === 'complete' 
                        ? 'text-primary' 
                        : step.status === 'progress'
                        ? 'text-yellow-500'
                        : 'text-muted-foreground'
                    }`}>
                      {step.status === 'complete' ? 'Complete' : step.status === 'progress' ? 'In Progress' : 'Pending'}
                    </div>
                  </div>
                ))}
              </div>

              {/* Budget Sliders */}
              <div className="space-y-6">
                <h4 className="font-semibold mb-4">Budget Allocation</h4>
                
                <div className="space-y-4">
                  {budgetItems.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">{item.category}</span>
                        <span className="text-sm font-medium">
                          ${item.amount.toLocaleString()} ({item.percentage}%)
                        </span>
                      </div>
                      <Progress value={item.percentage} className="h-3" />
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-primary/10 rounded-xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">$6,000</div>
                    <div className="text-sm text-muted-foreground">Total Monthly Budget</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
