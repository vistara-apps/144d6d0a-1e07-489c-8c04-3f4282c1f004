import { RoundUpTransaction } from './types';

export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    price: 0,
    features: ['Limited round-ups', 'Basic portfolio', 'Up to 1 goal'],
    maxRoundUps: 10,
    maxGoals: 1,
  },
  basic: {
    name: 'Basic',
    price: 5,
    features: ['Increased limits', 'Advanced portfolio', 'Social groups', 'Up to 5 goals'],
    maxRoundUps: 100,
    maxGoals: 5,
  },
  premium: {
    name: 'Premium',
    price: 15,
    features: ['All features', 'Premium analytics', 'Priority support', 'Unlimited goals'],
    maxRoundUps: -1, // unlimited
    maxGoals: -1, // unlimited
  },
};

export const PORTFOLIO_ASSETS = [
  { symbol: 'BTC', name: 'Bitcoin', color: '#F7931A' },
  { symbol: 'ETH', name: 'Ethereum', color: '#627EEA' },
  { symbol: 'BASE', name: 'Base Token', color: '#0052FF' },
  { symbol: 'USDC', name: 'USD Coin', color: '#2775CA' },
  { symbol: 'RWA', name: 'Real World Assets', color: '#FF6B35' },
];

export const MOCK_TRANSACTIONS: RoundUpTransaction[] = [
  {
    id: '1',
    originalAmount: 4.32,
    roundUpAmount: 0.68,
    merchant: 'Coffee Shop',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'completed',
  },
  {
    id: '2',
    originalAmount: 12.45,
    roundUpAmount: 0.55,
    merchant: 'Grocery Store',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    status: 'completed',
  },
  {
    id: '3',
    originalAmount: 8.99,
    roundUpAmount: 1.01,
    merchant: 'Gas Station',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: 'pending',
  },
];
