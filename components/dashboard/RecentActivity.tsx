'use client';

import { Card } from '@/components/ui/Card';
import { RoundUpTransaction } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface RecentActivityProps {
  transactions: RoundUpTransaction[];
}

export function RecentActivity({ transactions }: RecentActivityProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-400" size={16} />;
      case 'pending':
        return <Clock className="text-yellow-400" size={16} />;
      case 'failed':
        return <AlertCircle className="text-red-400" size={16} />;
      default:
        return <Clock className="text-gray-400" size={16} />;
    }
  };

  return (
    <Card>
      <h3 className="text-xl font-semibold text-white mb-4">Recent Round-Ups</h3>
      
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between p-3 glass-card rounded-lg">
            <div className="flex items-center">
              {getStatusIcon(transaction.status)}
              <div className="ml-3">
                <p className="text-white font-medium">{transaction.merchant}</p>
                <p className="text-white/60 text-sm">{formatDate(transaction.timestamp)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-medium">+{formatCurrency(transaction.roundUpAmount)}</p>
              <p className="text-white/60 text-sm">from {formatCurrency(transaction.originalAmount)}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
