import React from 'react';
import { useAppContext } from '../../context/AppContext';
import TradeDeficitChart from '../Charts/TradeDeficitChart';
import TopTradeTable from '../Tables/TopTradeTable';
import EmergingTrends from '../EmergingTrends/EmergingTrends';
import StatsCards from '../StatsCards/StatsCards';

const Dashboard: React.FC = () => {
  const { state } = useAppContext();

  return (
    <div className="space-y-6">
      <StatsCards />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <TradeDeficitChart />
        </div>
        <div>
          <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Key Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-muted">Current Deficit</span>
                <span className="text-red-400 font-medium">-$24.9B</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-muted">YoY Growth</span>
                <span className="text-green-400 font-medium">+8.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-muted">Trade Volume</span>
                <span className="text-dark-text font-medium">$119.4B</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-muted">Top Category</span>
                <span className="text-dark-text font-medium">Energy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopTradeTable type="exports" />
        <TopTradeTable type="imports" />
      </div>

      {state.subscriptionTier === 'premium' && <EmergingTrends />}
    </div>
  );
};

export default Dashboard;