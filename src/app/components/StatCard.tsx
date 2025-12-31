import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative';
  icon: React.ReactNode;
  iconColor: string;
}

export function StatCard({ title, value, change, changeType = 'positive', icon, iconColor }: StatCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${iconColor}`}>
          {icon}
        </div>
        {change && (
          <div className={`flex items-center gap-1 text-xs ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
            <TrendingUp className="size-3" />
            <span>{change}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <p className="text-2xl text-foreground">{value}</p>
      </div>
    </div>
  );
}
