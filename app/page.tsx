'use client';

import { AppShell } from '@/components/layout/AppShell';
import { PortfolioOverview } from '@/components/dashboard/PortfolioOverview';
import { AssetAllocation } from '@/components/dashboard/AssetAllocation';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { generateMockPortfolioData, calculatePortfolioValue } from '@/lib/utils';
import { MOCK_TRANSACTIONS } from '@/lib/constants';

export default function Dashboard() {
  const portfolioAssets = generateMockPortfolioData();
  const totalValue = calculatePortfolioValue(portfolioAssets);
  const totalChange = 2.45; // Mock 24h change
  const totalRoundUps = 45.67; // Mock monthly round-ups

  return (
    <AppShell currentPage="dashboard">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-white/80">Track your automated crypto investments</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <PortfolioOverview
              totalValue={totalValue}
              totalChange={totalChange}
              totalRoundUps={totalRoundUps}
            />
            <AssetAllocation assets={portfolioAssets} />
          </div>
          
          <div>
            <RecentActivity transactions={MOCK_TRANSACTIONS} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
