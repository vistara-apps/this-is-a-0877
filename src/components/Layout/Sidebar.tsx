import React from 'react';
import { BarChart3, TrendingUp, Globe, Settings, Crown, Menu } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const Sidebar: React.FC = () => {
  const { state } = useAppContext();

  const menuItems = [
    { icon: BarChart3, label: 'Dashboard', active: true },
    { icon: TrendingUp, label: 'Trade Analysis', active: false },
    { icon: Globe, label: 'Market Overview', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-dark-surface border-r border-dark-border">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-dark-text">TradeFlow</h1>
            <p className="text-xs text-dark-muted">Insights</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                item.active
                  ? 'bg-primary text-white'
                  : 'text-dark-muted hover:text-dark-text hover:bg-dark-border'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-8 p-4 bg-dark-border rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">
              {state.subscriptionTier === 'premium' ? 'Premium' : 'Free Plan'}
            </span>
          </div>
          <p className="text-xs text-dark-muted mb-3">
            {state.subscriptionTier === 'premium'
              ? 'Access to all features'
              : 'Upgrade for advanced analytics'}
          </p>
          {state.subscriptionTier === 'free' && (
            <button className="w-full bg-primary text-white text-xs py-2 rounded-md hover:bg-blue-600 transition-colors">
              Upgrade to Premium
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;