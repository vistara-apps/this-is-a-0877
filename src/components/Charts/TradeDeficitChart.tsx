import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useAppContext } from '../../context/AppContext';
import { mockTradeDeficitData, formatCurrency, convertToGold } from '../../data/mockData';

const TradeDeficitChart: React.FC = () => {
  const { state } = useAppContext();

  const data = mockTradeDeficitData.map(item => ({
    ...item,
    deficitDisplay: state.currency === 'USD' ? item.deficit : convertToGold(Math.abs(item.deficit)),
    exportsDisplay: state.currency === 'USD' ? item.exports : convertToGold(item.exports),
    importsDisplay: state.currency === 'USD' ? item.imports : convertToGold(item.imports),
  }));

  const formatTooltipValue = (value: number, name: string) => {
    if (state.currency === 'USD') {
      return [`$${Math.abs(value).toFixed(1)}B`, name];
    } else {
      return [`${value.toFixed(3)} oz Gold`, name];
    }
  };

  const formatXAxisLabel = (value: string) => {
    const date = new Date(value + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  return (
    <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-dark-text">India US trade deficit</h3>
          <p className="text-dark-muted text-sm">Monthly trade balance over time</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-dark-muted">Exports</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-dark-muted">Imports</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-dark-muted">Deficit</span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d3a" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxisLabel}
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => state.currency === 'USD' ? `$${value}B` : `${value.toFixed(2)} oz`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1e2028',
                border: '1px solid #2a2d3a',
                borderRadius: '8px',
                color: '#e5e7eb'
              }}
              formatter={formatTooltipValue}
              labelFormatter={(label) => formatXAxisLabel(label)}
            />
            <Line 
              type="monotone" 
              dataKey="exportsDisplay" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              name="Exports"
            />
            <Line 
              type="monotone" 
              dataKey="importsDisplay" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
              name="Imports"
            />
            <Line 
              type="monotone" 
              dataKey="deficitDisplay" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              name="Deficit"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TradeDeficitChart;