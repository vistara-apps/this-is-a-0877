import { TradeRecord, TradeDeficitData, TopTradeItem, EmergingTrend } from '../types';

export const mockTradeDeficitData: TradeDeficitData[] = [
  { date: '2023-01', deficit: -23.5, exports: 18.2, imports: 41.7 },
  { date: '2023-02', deficit: -25.1, exports: 17.8, imports: 42.9 },
  { date: '2023-03', deficit: -22.3, exports: 19.4, imports: 41.7 },
  { date: '2023-04', deficit: -24.8, exports: 18.9, imports: 43.7 },
  { date: '2023-05', deficit: -26.2, exports: 17.5, imports: 43.7 },
  { date: '2023-06', deficit: -23.9, exports: 19.1, imports: 43.0 },
  { date: '2023-07', deficit: -25.4, exports: 18.3, imports: 43.7 },
  { date: '2023-08', deficit: -24.1, exports: 19.8, imports: 43.9 },
  { date: '2023-09', deficit: -22.7, exports: 20.2, imports: 42.9 },
  { date: '2023-10', deficit: -26.8, exports: 17.9, imports: 44.7 },
  { date: '2023-11', deficit: -25.3, exports: 18.7, imports: 44.0 },
  { date: '2023-12', deficit: -24.9, exports: 19.3, imports: 44.2 },
];

export const mockTopExports: TopTradeItem[] = [
  {
    id: '1',
    product_name: 'Petroleum Products',
    product_category: 'Energy',
    value_usd: 8.2,
    change_percent: 12.5,
    direction: 'export',
  },
  {
    id: '2',
    product_name: 'Pharmaceuticals',
    product_category: 'Healthcare',
    value_usd: 6.8,
    change_percent: 8.3,
    direction: 'export',
  },
  {
    id: '3',
    product_name: 'Textiles and Garments',
    product_category: 'Manufacturing',
    value_usd: 5.4,
    change_percent: -2.1,
    direction: 'export',
  },
  {
    id: '4',
    product_name: 'Information Technology Services',
    product_category: 'Services',
    value_usd: 4.9,
    change_percent: 15.7,
    direction: 'export',
  },
  {
    id: '5',
    product_name: 'Gems & Jewelry',
    product_category: 'Luxury',
    value_usd: 4.2,
    change_percent: 5.2,
    direction: 'export',
  },
];

export const mockTopImports: TopTradeItem[] = [
  {
    id: '6',
    product_name: 'Crude Oil',
    product_category: 'Energy',
    value_usd: 15.3,
    change_percent: 7.8,
    direction: 'import',
  },
  {
    id: '7',
    product_name: 'Electronics & Components',
    product_category: 'Technology',
    value_usd: 12.7,
    change_percent: 11.2,
    direction: 'import',
  },
  {
    id: '8',
    product_name: 'Machinery',
    product_category: 'Industrial',
    value_usd: 8.9,
    change_percent: 4.6,
    direction: 'import',
  },
  {
    id: '9',
    product_name: 'Agricultural Products',
    product_category: 'Agriculture',
    value_usd: 6.1,
    change_percent: -1.3,
    direction: 'import',
  },
  {
    id: '10',
    product_name: 'Defense Equipment',
    product_category: 'Defense',
    value_usd: 4.8,
    change_percent: 22.1,
    direction: 'import',
  },
];

export const mockEmergingTrends: EmergingTrend[] = [
  {
    id: '1',
    product_category: 'Renewable Energy Equipment',
    growth_rate: 45.2,
    current_value: 1.2,
    potential_score: 9.2,
    description: 'Solar panels and wind turbines showing massive growth potential',
  },
  {
    id: '2',
    product_category: 'Electric Vehicle Components',
    growth_rate: 38.7,
    current_value: 0.8,
    potential_score: 8.8,
    description: 'Battery technology and EV parts demand surging',
  },
  {
    id: '3',
    product_category: 'Biotechnology Products',
    growth_rate: 32.1,
    current_value: 2.1,
    potential_score: 8.5,
    description: 'Gene therapy and biotech innovations gaining traction',
  },
  {
    id: '4',
    product_category: 'AI Hardware',
    growth_rate: 29.8,
    current_value: 1.5,
    potential_score: 8.2,
    description: 'Specialized chips for AI and machine learning applications',
  },
];

// Gold price conversion rate (mock - 1 USD = 0.0005 oz Gold approximately)
export const GOLD_CONVERSION_RATE = 0.0005;

export const convertToGold = (usdValue: number): number => {
  return usdValue * GOLD_CONVERSION_RATE;
};

export const formatCurrency = (value: number, currency: 'USD' | 'GOLD'): string => {
  if (currency === 'USD') {
    return `$${value.toFixed(1)}B`;
  } else {
    const goldValue = convertToGold(value);
    return `${goldValue.toFixed(3)} oz Gold`;
  }
};