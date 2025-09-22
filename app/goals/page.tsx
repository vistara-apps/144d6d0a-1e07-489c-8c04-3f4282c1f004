'use client';

import { AppShell } from '@/components/layout/AppShell';
import { GoalCard } from '@/components/goals/GoalCard';
import { Button } from '@/components/ui/Button';
import { Goal } from '@/lib/types';
import { Plus } from 'lucide-react';

const mockGoals: Goal[] = [
  {
    goalId: '1',
    userId: 'user1',
    name: 'Emergency Fund',
    targetAmount: 5000,
    currentAmount: 2340,
    deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    goalId: '2',
    userId: 'user1',
    name: 'New Laptop',
    targetAmount: 2000,
    currentAmount: 1850,
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    goalId: '3',
    userId: 'user1',
    name: 'Vacation Fund',
    targetAmount: 3000,
    currentAmount: 3000,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function Goals() {
  const activeGoals = mockGoals.filter(goal => goal.currentAmount < goal.targetAmount);
  const completedGoals = mockGoals.filter(goal => goal.currentAmount >= goal.targetAmount);

  return (
    <AppShell currentPage="goals">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Savings Goals</h1>
            <p className="text-white/80">Track progress towards your financial objectives</p>
          </div>
          <Button variant="primary">
            <Plus size={20} className="mr-2" />
            New Goal
          </Button>
        </div>

        {activeGoals.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Active Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeGoals.map((goal) => (
                <GoalCard key={goal.goalId} goal={goal} variant="active" />
              ))}
            </div>
          </div>
        )}

        {completedGoals.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Completed Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedGoals.map((goal) => (
                <GoalCard key={goal.goalId} goal={goal} variant="completed" />
              ))}
            </div>
          </div>
        )}

        {mockGoals.length === 0 && (
          <div className="text-center py-12">
            <div className="glass-card rounded-xl p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-white mb-4">No Goals Yet</h3>
              <p className="text-white/80 mb-6">
                Create your first savings goal to start building towards your financial objectives.
              </p>
              <Button variant="primary">
                <Plus size={20} className="mr-2" />
                Create Your First Goal
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
