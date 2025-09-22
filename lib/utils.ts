import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function calculatePortfolioValue(assets: any[]): number {
  return assets.reduce((total, asset) => total + asset.value, 0);
}

export function generateMockPortfolioData() {
  return [
    { symbol: 'BTC', name: 'Bitcoin', amount: 0.0234, value: 1250.45, change24h: 2.34, allocation: 45, color: '#F7931A' },
    { symbol: 'ETH', name: 'Ethereum', amount: 0.8921, value: 890.23, change24h: -1.23, allocation: 32, color: '#627EEA' },
    { symbol: 'BASE', name: 'Base Token', amount: 156.78, value: 345.67, change24h: 5.67, allocation: 12, color: '#0052FF' },
    { symbol: 'USDC', name: 'USD Coin', amount: 234.56, value: 234.56, change24h: 0.01, allocation: 8, color: '#2775CA' },
    { symbol: 'RWA', name: 'Real World Assets', amount: 45.23, value: 89.12, change24h: 1.45, allocation: 3, color: '#FF6B35' },
  ];
}
