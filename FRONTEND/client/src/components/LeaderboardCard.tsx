import { mockLeaderboard } from '@/data/mockData';

export default function LeaderboardCard() {
  const getRankBadge = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-br from-primary to-secondary";
    if (rank === 2) return "bg-gradient-to-br from-gray-400 to-gray-600";
    if (rank === 3) return "bg-gradient-to-br from-amber-500 to-amber-700";
    return "bg-muted";
  };

  const getTrendColor = (rank: number) => {
    if (rank === 1) return "text-primary";
    if (rank === 2) return "text-secondary";
    if (rank === 3) return "text-yellow-500";
    return "text-muted-foreground";
  };

  return (
    <div className="glass-card rounded-2xl p-6" data-testid="leaderboard-card">
      <h4 className="font-semibold mb-4">Top Performers This Month</h4>
      <div className="space-y-3">
        {mockLeaderboard.slice(0, 3).map((athlete, index) => (
          <div 
            key={athlete.id}
            className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
            data-testid={`leaderboard-rank-${index + 1}`}
          >
            <div className={`flex items-center justify-center w-8 h-8 ${getRankBadge(index + 1)} rounded-full text-white font-bold text-sm`}>
              {index + 1}
            </div>
            <img 
              src={athlete.profileImage} 
              alt={`${athlete.name} profile`}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="font-medium" data-testid={`athlete-name-${index + 1}`}>
                {athlete.name}
              </div>
              <div className="text-sm text-muted-foreground">
                {athlete.sport} • {athlete.xp.toLocaleString()} XP
              </div>
            </div>
            <div className="text-right">
              <div className={`text-lg font-bold ${getTrendColor(index + 1)}`}>
                ↑ {245 - index * 25}
              </div>
              <div className="text-xs text-muted-foreground">This week</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-center">
        <button 
          className="text-primary hover:text-secondary transition-colors text-sm"
          data-testid="view-full-leaderboard"
        >
          View Full Leaderboard
        </button>
      </div>
    </div>
  );
}
