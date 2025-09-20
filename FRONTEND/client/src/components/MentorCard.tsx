import { Star, Medal, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Coach } from '@/data/mockData';

interface MentorCardProps {
  mentor: Coach;
  onConnect?: (mentorId: string) => void;
  onViewProfile?: (mentorId: string) => void;
}

export default function MentorCard({ mentor, onConnect, onViewProfile }: MentorCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div 
      className="mentor-card glass-card rounded-2xl p-6 min-w-80 cursor-pointer transition-all duration-300"
      data-testid={`mentor-card-${mentor.id}`}
    >
      <div className="text-center mb-4">
        <img 
          src={mentor.profileImage} 
          alt={`${mentor.name} profile`}
          className="w-20 h-20 rounded-full mx-auto mb-3 object-cover ring-4 ring-primary/20"
          data-testid={`mentor-image-${mentor.id}`}
        />
        <h4 className="font-semibold" data-testid={`mentor-name-${mentor.id}`}>
          {mentor.name}
        </h4>
        <p className="text-sm text-muted-foreground" data-testid={`mentor-sport-${mentor.id}`}>
          {mentor.sport}
        </p>
        <div className="flex justify-center mt-2 items-center space-x-2">
          <div className="flex">
            {renderStars(mentor.rating)}
          </div>
          <span className="text-sm text-muted-foreground" data-testid={`mentor-rating-${mentor.id}`}>
            {mentor.rating}
          </span>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center text-sm">
          <Medal className="mr-2 text-primary" size={16} />
          <span data-testid={`mentor-medals-${mentor.id}`}>
            {mentor.medals}x Olympic Medals
          </span>
        </div>
        <div className="flex items-center text-sm">
          <Users className="mr-2 text-secondary" size={16} />
          <span data-testid={`mentor-athletes-${mentor.id}`}>
            {mentor.athletesCoached}+ Athletes Coached
          </span>
        </div>
        <div className="flex items-center text-sm">
          <Clock className="mr-2 text-purple-400" size={16} />
          <span data-testid={`mentor-experience-${mentor.id}`}>
            {mentor.experience} Years Experience
          </span>
        </div>
      </div>
      
      <div className="mt-4 space-y-2">
        <Button
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => onConnect?.(mentor.id)}
          data-testid={`connect-mentor-${mentor.id}`}
        >
          Connect
        </Button>
        <Button
          variant="outline"
          className="w-full glass text-foreground hover:bg-primary/10"
          onClick={() => onViewProfile?.(mentor.id)}
          data-testid={`view-mentor-profile-${mentor.id}`}
        >
          View Profile
        </Button>
      </div>
    </div>
  );
}
