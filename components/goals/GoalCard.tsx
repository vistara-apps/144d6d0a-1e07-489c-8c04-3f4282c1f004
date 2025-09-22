'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Goal } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Target, Calendar } from 'lucide-react';

interface GoalCardProps {
  goal: Goal;
  variant?: 'active' | 'completed';
}

export function GoalCard({ goal, variant = 'active' }: GoalCardProps) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const isCompleted = variant === 'completed' || progress >= 100;

  return (
    <Card className={`${isCompleted ? 'border-green-400/50' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Target className={`mr-3 ${isCompleted ? 'text-green-400' : 'text-white'}`} size={24} />
          <div>
            <h3 className="text-lg font-semibold text-white">{goal.name}</h3>
            {goal.deadline && (
              <div className="flex items-center text-white/60 text-sm mt-1">
                <Calendar size={14} className="mr-1" />
                {goal.deadline.toLocaleDateString()}
              </div>
            )}
          </div>
        </div>
        {isCompleted && (
          <span className="bg-green-400/20 text-green-400 px-2 py-1 rounded-full text-xs font-medium">
            Completed
          </span>
        )}
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-white/80 mb-2">
          <span>{formatCurrency(goal.currentAmount)}</span>
          <span>{formatCurrency(goal.targetAmount)}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              isCompleted ? 'bg-green-400' : 'bg-white'
            }`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="text-white/60 text-sm mt-2">
          {Math.round(progress)}% complete
        </p>
      </div>

      {!isCompleted && (
        <Button variant="outline" size="sm" className="w-full">
          Add Funds
        </Button>
      )}
    </Card>
  );
}
