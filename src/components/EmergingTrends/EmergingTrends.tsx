import React from 'react';
import { TrendingUp, Star, Lock } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { mockEmergingTrends, formatCurrency } from '../../data/mockData';

const EmergingTrends: React.FC = () => {
  const { state } = useAppContext();

  if (state.subscriptionTier !== 'premium') {
    return (
      <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
        <div className="text-center py-8">
          <Lock className="w-12 h-12 text-dark-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-dark-text mb-2">Premium Feature</h3>
          <p className="text-dark-muted mb-4">
            Emerging Trade Trend Identification is available for Premium subscribers
          </p>
          <button 
            onClick={() => {
              // In a real app, this would trigger the upgrade flow
              alert('Upgrade functionality would be implemented here');
            }}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Upgrade to Premium
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Star className="w-5 h-5 text-yellow-500" />
        <h3 className="text-lg font-semibold text-dark-text">Emerging Trade Trends</h3>
        <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">Premium</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockEmergingTrends.map((trend) => (
          <div key={trend.id} className="bg-dark-border/50 rounded-lg p-4 hover:bg-dark-border transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-dark-text font-medium text-sm">{trend.product_category}</h4>
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs font-medium">+{trend.growth_rate}%</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <p className="text-dark-muted text-xs">Current Value</p>
                <p className="text-dark-text font-medium">
                  {formatCurrency(trend.current_value, state.currency)}
                </p>
              </div>
              <div>
                <p className="text-dark-muted text-xs">Potential Score</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-dark-border rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(trend.potential_score / 10) * 100}%` }}
                    />
                  </div>
                  <span className="text-dark-text text-xs font-medium">
                    {trend.potential_score}/10
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-dark-muted text-xs">{trend.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmergingTrends;