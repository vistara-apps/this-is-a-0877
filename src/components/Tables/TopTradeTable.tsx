import React, { useState } from 'react';
import { ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { mockTopExports, mockTopImports, formatCurrency } from '../../data/mockData';
import { TopTradeItem } from '../../types';

interface TopTradeTableProps {
  type: 'exports' | 'imports';
}

const TopTradeTable: React.FC<TopTradeTableProps> = ({ type }) => {
  const { state } = useAppContext();
  const [sortField, setSortField] = useState<keyof TopTradeItem>('value_usd');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const data = type === 'exports' ? mockTopExports : mockTopImports;
  
  const sortedData = [...data].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return sortDirection === 'asc' 
      ? String(aValue).localeCompare(String(bValue))
      : String(bValue).localeCompare(String(aValue));
  });

  const handleSort = (field: keyof TopTradeItem) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  return (
    <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-dark-text">
          Top {type === 'exports' ? 'Exports to US' : 'Imports from US'}
        </h3>
        <span className="text-xs text-dark-muted">
          {state.currency === 'USD' ? 'Billions USD' : 'Thousands oz Gold'}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-border">
              <th className="text-left py-3 text-dark-muted text-xs font-medium">
                <button
                  onClick={() => handleSort('product_name')}
                  className="flex items-center gap-1 hover:text-dark-text"
                >
                  Product
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left py-3 text-dark-muted text-xs font-medium">
                <button
                  onClick={() => handleSort('product_category')}
                  className="flex items-center gap-1 hover:text-dark-text"
                >
                  Category
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-right py-3 text-dark-muted text-xs font-medium">
                <button
                  onClick={() => handleSort('value_usd')}
                  className="flex items-center gap-1 hover:text-dark-text ml-auto"
                >
                  Value
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-right py-3 text-dark-muted text-xs font-medium">
                <button
                  onClick={() => handleSort('change_percent')}
                  className="flex items-center gap-1 hover:text-dark-text ml-auto"
                >
                  Change
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item, index) => (
              <tr key={item.id} className="border-b border-dark-border/50 hover:bg-dark-border/30 transition-colors">
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-amber-600' :
                      'bg-blue-500'
                    }`} />
                    <span className="text-dark-text text-sm font-medium">{item.product_name}</span>
                  </div>
                </td>
                <td className="py-3 text-dark-muted text-sm">{item.product_category}</td>
                <td className="py-3 text-right text-dark-text text-sm font-medium">
                  {formatCurrency(item.value_usd, state.currency)}
                </td>
                <td className="py-3 text-right">
                  <div className={`flex items-center justify-end gap-1 ${
                    item.change_percent >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {item.change_percent >= 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span className="text-sm font-medium">
                      {item.change_percent >= 0 ? '+' : ''}{item.change_percent.toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopTradeTable;