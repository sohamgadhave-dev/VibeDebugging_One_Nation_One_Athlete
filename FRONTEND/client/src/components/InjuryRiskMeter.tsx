interface InjuryRiskMeterProps {
  riskScore: string;
  riskPercentage: number;
}

export default function InjuryRiskMeter({ riskScore, riskPercentage }: InjuryRiskMeterProps) {
  const getRotation = (percentage: number) => {
    // Convert percentage to rotation angle (-60deg to 60deg)
    const angle = -60 + (percentage * 120 / 100);
    return angle;
  };

  const getRiskColor = (score: string) => {
    switch (score.toLowerCase()) {
      case 'low':
        return 'text-secondary';
      case 'medium':
        return 'text-yellow-500';
      case 'high':
        return 'text-destructive';
      default:
        return 'text-secondary';
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6" data-testid="injury-risk-meter">
      <h3 className="text-lg font-semibold mb-4">Injury Risk Assessment</h3>
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          <div className="w-full h-full rounded-full bg-gradient-to-r from-secondary via-yellow-500 to-destructive opacity-20"></div>
          <div className="absolute inset-4 bg-background rounded-full flex items-center justify-center">
            <div className="text-center">
              <div className={`text-2xl font-bold ${getRiskColor(riskScore)}`} data-testid="risk-score">
                {riskScore}
              </div>
              <div className="text-xs text-muted-foreground" data-testid="risk-percentage">
                {riskPercentage}%
              </div>
            </div>
          </div>
          {/* Risk indicator needle */}
          <div 
            className="absolute top-1/2 left-1/2 w-0.5 h-12 bg-foreground origin-bottom transform -translate-x-1/2 -translate-y-12 transition-transform duration-1000"
            style={{ transform: `translate(-50%, -3rem) rotate(${getRotation(riskPercentage)}deg)` }}
          ></div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-secondary">Low Risk</span>
          <span className="text-destructive">High Risk</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Based on training load, recovery, and biomechanics
        </p>
      </div>
    </div>
  );
}
