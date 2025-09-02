import React from 'react';
import { Search, Bell, User, DollarSign, Coins } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const Header: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const toggleCurrency = () => {
    dispatch({ type: 'TOGGLE_CURRENCY' });
  };

  return (
    <header className="bg-dark-surface border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold text-dark-text">
            India US trade data
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-muted" />
            <input
              type="text"
              placeholder="Search products, categories..."
              className="pl-10 pr-4 py-2 bg-dark-border border border-dark-border rounded-lg text-sm text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-80"
            />
          </div>

          <button
            onClick={toggleCurrency}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              state.currency === 'USD'
                ? 'bg-primary text-white'
                : 'bg-yellow-600 text-white'
            }`}
          >
            {state.currency === 'USD' ? (
              <>
                <DollarSign className="w-4 h-4" />
                USD
              </>
            ) : (
              <>
                <Coins className="w-4 h-4" />
                GOLD
              </>
            )}
          </button>

          <button className="p-2 text-dark-muted hover:text-dark-text hover:bg-dark-border rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-dark-border">
            <div className="text-right">
              <p className="text-sm font-medium text-dark-text">Demo User</p>
              <p className="text-xs text-dark-muted capitalize">{state.subscriptionTier} Plan</p>
            </div>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;