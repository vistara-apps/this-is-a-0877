import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export type Currency = 'USD' | 'GOLD';
export type SubscriptionTier = 'free' | 'premium';

interface AppState {
  currency: Currency;
  subscriptionTier: SubscriptionTier;
  user: {
    id: string;
    email: string;
    created_at: string;
  } | null;
}

type AppAction =
  | { type: 'TOGGLE_CURRENCY' }
  | { type: 'SET_SUBSCRIPTION_TIER'; payload: SubscriptionTier }
  | { type: 'SET_USER'; payload: AppState['user'] };

const initialState: AppState = {
  currency: 'USD',
  subscriptionTier: 'free',
  user: {
    id: '1',
    email: 'demo@tradeflow.com',
    created_at: new Date().toISOString(),
  },
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'TOGGLE_CURRENCY':
      return {
        ...state,
        currency: state.currency === 'USD' ? 'GOLD' : 'USD',
      };
    case 'SET_SUBSCRIPTION_TIER':
      return {
        ...state,
        subscriptionTier: action.payload,
      };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};