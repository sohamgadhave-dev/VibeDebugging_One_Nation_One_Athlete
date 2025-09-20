import { Button } from '@/components/ui/button';
import type { Athlete } from '@/data/mockData';

interface AthleteCardProps {
  athlete: Athlete;
  onMessage?: (athleteId: string) => void;
  onDetails?: (athleteId: string) => void;
}

export default function AthleteCard({ athlete, onMessage, onDetails }: AthleteCardProps) {
  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 95) return 'text-secondary';
    if (attendance >= 85) return 'text-yellow-500';
    return 'text-destructive';
  };

  return (
    <div 
      className="p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
      data-testid={`athlete-card-${athlete.id}`}
    >
      <div className="flex items-center space-x-3 mb-3">
        <img 
          src={athlete.profileImage} 
          alt={`${athlete.name} profile`}
          className="w-12 h-12 rounded-full object-cover"
          data-testid={`athlete-image-${athlete.id}`}
        />
        <div>
          <div className="font-medium" data-testid={`athlete-name-${athlete.id}`}>
            {athlete.name}
          </div>
          <div className="text-sm text-muted-foreground" data-testid={`athlete-sport-${athlete.id}`}>
            {athlete.sport}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-center mb-3">
        <div>
          <div className="text-lg font-bold text-primary" data-testid={`athlete-level-${athlete.id}`}>
            Level {athlete.level}
          </div>
          <div className="text-xs text-muted-foreground">Performance</div>
        </div>
        <div>
          <div className={`text-lg font-bold ${getAttendanceColor(athlete.attendance)}`} data-testid={`athlete-attendance-${athlete.id}`}>
            {athlete.attendance}%
          </div>
          <div className="text-xs text-muted-foreground">Attendance</div>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <Button
          size="sm"
          className="flex-1 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => onMessage?.(athlete.id)}
          data-testid={`message-athlete-${athlete.id}`}
        >
          Message
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs glass text-foreground hover:bg-primary/10"
          onClick={() => onDetails?.(athlete.id)}
          data-testid={`athlete-details-${athlete.id}`}
        >
          Details
        </Button>
      </div>
    </div>
  );
}
