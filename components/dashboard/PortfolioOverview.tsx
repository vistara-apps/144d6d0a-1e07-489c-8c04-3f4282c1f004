'use client';

import { Card } from '@/components/ui/Card';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface PortfolioOverviewProps {
  totalValue: number;
  totalChange: number;
  totalRoundUps: number;
}

export function PortfolioOverview({ totalValue, totalChange, totalRoundUps }: PortfolioOverviewProps) {
  const isPositive = totalChange >= 0;

  return (
    <Card className="mb-6">
      <div className="text-center">
        <p className="text-white/80 text-sm mb-2">Total Portfolio Value</p>
        <h2 className="text-4xl font-bold text-white mb-4">
          {formatCurrency(totalValue)}
        </h2>
        
        <div className="flex items-center justify-center mb-4">
          {isPositive ? (
            <TrendingUp className="text-green-400 mr-2" size={20} />
          ) : (
            <TrendingDown className="text-red-400 mr-2" size={20} />
          )}
          <span className={`text-lg font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {formatPercentage(totalChange)}
          </span>
          <span className="text-white/60 ml-2">24h</span>
        </div>

        <div className="glass-card rounded-lg p-4">
          <p className="text-white/80 text-sm">Total Round-Ups This Month</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(totalRoundUps)}</p>
        </div>
      </div>
    </Card>
  );
}
