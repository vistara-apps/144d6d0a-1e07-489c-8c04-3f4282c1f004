'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Group } from '@/lib/types';
import { Users, TrendingUp } from 'lucide-react';

interface SocialGroupCardProps {
  group: Group;
}

export function SocialGroupCard({ group }: SocialGroupCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Users className="text-white mr-3" size={24} />
          <div>
            <h3 className="text-lg font-semibold text-white">{group.name}</h3>
            <p className="text-white/60 text-sm">{group.memberCount} members</p>
          </div>
        </div>
        <TrendingUp className="text-green-400" size={20} />
      </div>

      <p className="text-white/80 text-sm mb-4 line-clamp-2">
        {group.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="text-sm text-white/60">
          Created {group.createdAt.toLocaleDateString()}
        </div>
        <Button variant="outline" size="sm">
          Join Group
        </Button>
      </div>
    </Card>
  );
}
