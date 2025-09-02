export interface TradeRecord {
  id: string;
  country_from: string;
  country_to: string;
  product_category: string;
  product_name: string;
  value_usd: number;
  date: string;
}

export interface TradeDeficitData {
  date: string;
  deficit: number;
  exports: number;
  imports: number;
}

export interface TopTradeItem {
  id: string;
  product_name: string;
  product_category: string;
  value_usd: number;
  change_percent: number;
  direction: 'export' | 'import';
}

export interface EmergingTrend {
  id: string;
  product_category: string;
  growth_rate: number;
  current_value: number;
  potential_score: number;
  description: string;
}