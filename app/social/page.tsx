'use client';

import { AppShell } from '@/components/layout/AppShell';
import { SocialGroupCard } from '@/components/social/SocialGroupCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Group } from '@/lib/types';
import { Plus, Search } from 'lucide-react';

const mockGroups: Group[] = [
  {
    groupId: '1',
    name: 'Crypto Beginners',
    description: 'A supportive community for those just starting their crypto investment journey. Share tips, ask questions, and grow together!',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    memberCount: 234,
  },
  {
    groupId: '2',
    name: 'Emergency Fund Challenge',
    description: 'Join us in building emergency funds through automated round-ups. Goal: $5,000 by end of year!',
    goalId: 'goal1',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    memberCount: 89,
  },
  {
    groupId: '3',
    name: 'DeFi Enthusiasts',
    description: 'Advanced group focused on decentralized finance strategies and tokenized real-world assets.',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    memberCount: 156,
  },
];

export default function Social() {
  return (
    <AppShell currentPage="social">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Social Groups</h1>
            <p className="text-white/80">Connect with others and achieve goals together</p>
          </div>
          <Button variant="primary">
            <Plus size={20} className="mr-2" />
            Create Group
          </Button>
        </div>

        <div className="mb-6">
          <Input
            variant="withIcon"
            icon={<Search className="text-white/60" size={20} />}
            placeholder="Search groups..."
            className="max-w-md"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockGroups.map((group) => (
            <SocialGroupCard key={group.groupId} group={group} />
          ))}
        </div>

        {mockGroups.length === 0 && (
          <div className="text-center py-12">
            <div className="glass-card rounded-xl p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-white mb-4">No Groups Found</h3>
              <p className="text-white/80 mb-6">
                Be the first to create a social savings group and invite others to join your financial journey.
              </p>
              <Button variant="primary">
                <Plus size={20} className="mr-2" />
                Create Your First Group
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
