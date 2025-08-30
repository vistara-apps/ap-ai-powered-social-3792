import React from 'react';
import { Users, Activity, Brain, TrendingUp } from 'lucide-react';
import { useData } from '../context/DataContext';

const MetricsGrid: React.FC = () => {
  const { metrics } = useData();

  const metricCards = [
    {
      title: 'Total Users',
      value: metrics.totalUsers.toLocaleString(),
      change: '+12.3%',
      icon: Users,
      color: 'text-blue-400'
    },
    {
      title: 'Active Connections',
      value: metrics.activeConnections.toLocaleString(),
      change: '+8.7%',
      icon: Activity,
      color: 'text-green-400'
    },
    {
      title: 'Content Engagement',
      value: `${metrics.contentEngagement.toFixed(1)}%`,
      change: '+5.2%',
      icon: TrendingUp,
      color: 'text-purple-400'
    },
    {
      title: 'AI Accuracy',
      value: `${metrics.aiAccuracy.toFixed(1)}%`,
      change: '+2.1%',
      icon: Brain,
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-4">
      {metricCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-dark-surface rounded-lg p-4 border border-dark-border">
            <div className="flex items-center justify-between mb-2">
              <Icon className={`h-5 w-5 ${card.color}`} />
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
                {card.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white">{card.value}</h3>
            <p className="text-sm text-gray-400">{card.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsGrid;