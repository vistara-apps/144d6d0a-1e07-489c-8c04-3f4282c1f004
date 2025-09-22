'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SUBSCRIPTION_TIERS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import {
  User,
  CreditCard,
  Shield,
  Bell,
  Smartphone,
  LogOut,
  Crown,
  Plus
} from 'lucide-react';

export default function Settings() {
  const currentTier = 'basic';

  return (
    <AppShell currentPage="settings">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-white/80">Manage your account and preferences</p>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <Card>
            <div className="flex items-center mb-4">
              <User className="text-white mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Profile</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm mb-2">Email</label>
                <Input placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-2">Display Name</label>
                <Input placeholder="Your Name" />
              </div>
              <Button variant="outline" size="sm">
                Update Profile
              </Button>
            </div>
          </Card>

          {/* Subscription */}
          <Card>
            <div className="flex items-center mb-4">
              <Crown className="text-white mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Subscription</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 glass-card rounded-lg">
                <div>
                  <p className="text-white font-medium">Current Plan: {SUBSCRIPTION_TIERS[currentTier as keyof typeof SUBSCRIPTION_TIERS].name}</p>
                  <p className="text-white/60 text-sm">
                    {formatCurrency(SUBSCRIPTION_TIERS[currentTier as keyof typeof SUBSCRIPTION_TIERS].price)}/month
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Upgrade
                </Button>
              </div>
              <div className="text-sm text-white/80">
                <p className="mb-2">Current features:</p>
                <ul className="space-y-1">
                  {SUBSCRIPTION_TIERS[currentTier as keyof typeof SUBSCRIPTION_TIERS].features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          {/* Connected Accounts */}
          <Card>
            <div className="flex items-center mb-4">
              <CreditCard className="text-white mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Connected Accounts</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 glass-card rounded-lg">
                <div>
                  <p className="text-white font-medium">Bank Account</p>
                  <p className="text-white/60 text-sm">****1234 - Chase Bank</p>
                </div>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="mr-2" size={16} />
                Add Account
              </Button>
            </div>
          </Card>

          {/* Security */}
          <Card>
            <div className="flex items-center mb-4">
              <Shield className="text-white mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Security</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Two-Factor Authentication</p>
                  <p className="text-white/60 text-sm">Add an extra layer of security</p>
                </div>
                <Button variant="outline" size="sm">
                  Enable
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Change Password</p>
                  <p className="text-white/60 text-sm">Update your account password</p>
                </div>
                <Button variant="outline" size="sm">
                  Change
                </Button>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card>
            <div className="flex items-center mb-4">
              <Bell className="text-white mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Notifications</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Round-up Notifications</p>
                  <p className="text-white/60 text-sm">Get notified when round-ups are invested</p>
                </div>
                <div className="w-12 h-6 bg-white/20 rounded-full p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full transition-transform duration-200 translate-x-6" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Goal Progress</p>
                  <p className="text-white/60 text-sm">Updates on your savings goals</p>
                </div>
                <div className="w-12 h-6 bg-white/20 rounded-full p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full transition-transform duration-200 translate-x-6" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Social Activity</p>
                  <p className="text-white/60 text-sm">Group updates and achievements</p>
                </div>
                <div className="w-12 h-6 bg-white/20 rounded-full p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full transition-transform duration-200" />
                </div>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="border-red-400/50">
            <div className="flex items-center mb-4">
              <LogOut className="text-red-400 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-red-400">Account Actions</h2>
            </div>
            <div className="space-y-4">
              <Button variant="destructive" size="sm">
                Sign Out
              </Button>
              <Button variant="outline" size="sm" className="border-red-400/50 text-red-400 hover:bg-red-400/10">
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
