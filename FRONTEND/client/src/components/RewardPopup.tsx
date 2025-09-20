import { useState, useEffect } from 'react';
import { Trophy, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockAchievements } from '@/data/mockData';

interface RewardPopupProps {
  isVisible: boolean;
  onClose: () => void;
  achievement?: typeof mockAchievements[0];
}

export default function RewardPopup({ isVisible, onClose, achievement }: RewardPopupProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
    }
  }, [isVisible]);

  const handleClose = () => {
    setShow(false);
    setTimeout(onClose, 300); // Wait for animation
  };

  if (!isVisible && !show) return null;

  const currentAchievement = achievement || mockAchievements[0];

  return (
    <div 
      className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center transition-all duration-300 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
      data-testid="reward-popup"
    >
      <div className={`glass-card rounded-2xl p-8 max-w-md mx-4 text-center transform transition-all duration-300 ${
        show ? 'scale-100 translate-y-0' : 'scale-90 translate-y-8'
      }`}>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="absolute top-4 right-4 opacity-70 hover:opacity-100"
          data-testid="close-reward-popup"
        >
          <X className="h-4 w-4" />
        </Button>
        
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-slow">
          <Trophy className="text-white text-3xl" size={32} />
        </div>
        
        <h3 className="text-2xl font-bold gradient-text mb-2" data-testid="achievement-title">
          Achievement Unlocked!
        </h3>
        
        <p className="text-lg font-semibold mb-2" data-testid="achievement-name">
          {currentAchievement.name}
        </p>
        
        <p className="text-muted-foreground mb-4" data-testid="achievement-description">
          {currentAchievement.description}
        </p>
        
        <div className="text-center mb-6">
          <div className="text-3xl font-bold text-primary" data-testid="xp-reward">
            +{currentAchievement.xpReward} XP
          </div>
          <div className="text-sm text-muted-foreground">Experience Points Earned</div>
        </div>
        
        <Button
          onClick={handleClose}
          className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors neon-glow"
          data-testid="reward-popup-close"
        >
          Awesome!
        </Button>
      </div>
    </div>
  );
}
