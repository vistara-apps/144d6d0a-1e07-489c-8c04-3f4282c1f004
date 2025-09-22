'use client';

import { Card } from '@/components/ui/Card';
import { PortfolioAsset } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface AssetAllocationProps {
  assets: PortfolioAsset[];
}

export function AssetAllocation({ assets }: AssetAllocationProps) {
  return (
    <Card className="mb-6">
      <h3 className="text-xl font-semibold text-white mb-4">Asset Allocation</h3>
      
      {/* Donut chart representation */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            {assets.map((asset, index) => {
              const circumference = 2 * Math.PI * 40;
              const strokeDasharray = `${(asset.allocation / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -assets.slice(0, index).reduce((acc, a) => acc + (a.allocation / 100) * circumference, 0);
              
              return (
                <circle
                  key={asset.symbol}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke={asset.color}
                  strokeWidth="8"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-white text-xs">Portfolio</p>
            </div>
          </div>
        </div>
      </div>

      {/* Asset list */}
      <div className="space-y-3">
        {assets.map((asset) => (
          <div key={asset.symbol} className="flex items-center justify-between">
            <div className="flex items-center">
              <div
                className="w-3 h-3 rounded-full mr-3"
                style={{ backgroundColor: asset.color }}
              />
              <div>
                <p className="text-white font-medium">{asset.symbol}</p>
                <p className="text-white/60 text-sm">{asset.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-medium">{formatCurrency(asset.value)}</p>
              <p className="text-white/60 text-sm">{asset.allocation}%</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
