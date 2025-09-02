import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Globe } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatCurrency } from '../../data/mockData';

const StatsCards: React.FC = () => {
  const { state } = useAppContext();

  const stats = [
    {
      title: 'Total Trade Volume',
      value: 119.4,
      change: 8.2,
      icon: Globe,
      positive: true,
    },
    {
      title: 'US Exports to India',
      value: 44.2,
      change: 12.5,
      icon: TrendingUp,
      positive: true,
    },
    {
      title: 'India Exports to US',
      value: 19.3,
      change: 5.8,
      icon: TrendingUp,
      positive: true,
    },
    {
      title: 'Trade Deficit',
      value: 24.9,
      change: -2.1,
      icon: TrendingDown,
      positive: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg ${
              stat.positive 
                ? 'bg-green-500/10 text-green-400' 
                : 'bg-red-500/10 text-red-400'
            }`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className={`flex items-center gap-1 text-xs ${
              stat.change >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {stat.change >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {stat.change >= 0 ? '+' : ''}{stat.change}%
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-dark-text mb-1">
              {formatCurrency(stat.value, state.currency)}
            </h3>
            <p className="text-dark-muted text-sm">{stat.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;