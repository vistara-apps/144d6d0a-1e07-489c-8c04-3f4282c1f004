export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
  email?: string;
  subscriptionTier: 'free' | 'basic' | 'premium';
  createdAt: Date;
  updatedAt: Date;
}

export interface Investment {
  investmentId: string;
  userId: string;
  amount: number;
  assetSymbol: string;
  timestamp: Date;
}

export interface Goal {
  goalId: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Group {
  groupId: string;
  name: string;
  description: string;
  goalId?: string;
  createdAt: Date;
  memberCount: number;
}

export interface LinkedAccount {
  accountId: string;
  userId: string;
  provider: string;
  accountIdentifier: string;
  linkedAt: Date;
}

export interface PortfolioAsset {
  symbol: string;
  name: string;
  amount: number;
  value: number;
  change24h: number;
  allocation: number;
  color: string;
}

export interface RoundUpTransaction {
  id: string;
  originalAmount: number;
  roundUpAmount: number;
  merchant: string;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
}
