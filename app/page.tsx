'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { BarChart3, TrendingUp, Users, Award, Activity, Share2 } from 'lucide-react';
import { MetricCard } from './components/MetricCard';
import { AnalyticsChart } from './components/AnalyticsChart';
import { InsightCard } from './components/InsightCard';
import { BadgeShowcase } from './components/BadgeShowcase';
import { ConnectWalletButton } from './components/ConnectWalletButton';

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'insights' | 'badges'>('overview');

  useEffect(() => {
    // CRITICAL: Call sdk.actions.ready() to prevent infinite loading
    sdk.actions.ready();
    setIsReady(true);
  }, []);

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="animate-pulse">
          <BarChart3 className="w-12 h-12 text-accent" />
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-fg">Web3 Analytics</h1>
                <p className="text-xs text-muted">Socialized Insights</p>
              </div>
            </div>
            <ConnectWalletButton />
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex gap-6">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'insights', label: 'Insights', icon: TrendingUp },
              { id: 'badges', label: 'Badges', icon: Award },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-muted hover:text-fg'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Users"
                value="15,876"
                change="+12.5%"
                trend="up"
                icon={Users}
              />
              <MetricCard
                title="Active DApps"
                value="23"
                change="+3"
                trend="up"
                icon={Activity}
              />
              <MetricCard
                title="Insights Shared"
                value="1,234"
                change="+45.2%"
                trend="up"
                icon={Share2}
              />
              <MetricCard
                title="Badges Earned"
                value="567"
                change="+89"
                trend="up"
                icon={Award}
              />
            </div>

            {/* Analytics Chart */}
            <AnalyticsChart />

            {/* Recent Activity */}
            <div className="bg-surface rounded-lg p-6">
              <h2 className="text-lg font-semibold text-fg mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {[
                  { user: 'analyst.eth', action: 'contributed insight', target: 'Uniswap V3', time: '2m ago' },
                  { user: 'defi-guru.eth', action: 'earned badge', target: 'DeFi Expert', time: '15m ago' },
                  { user: 'crypto-whale.eth', action: 'shared report', target: 'Base TVL Analysis', time: '1h ago' },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-bg last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-xs font-medium text-accent">
                          {activity.user.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-fg">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                        </p>
                        <p className="text-xs text-muted">{activity.target}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-fg">Collaborative Insights</h2>
              <button className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
                Add Insight
              </button>
            </div>
            <InsightCard
              author="analyst.eth"
              insight="Base TVL has increased 45% this week, driven primarily by new DeFi protocols launching. Expect continued growth as more projects migrate from Ethereum mainnet."
              upvotes={234}
              downvotes={12}
              timestamp="2 hours ago"
              category="DeFi"
            />
            <InsightCard
              author="defi-guru.eth"
              insight="Uniswap V3 on Base showing strong volume growth. Daily active users up 67% month-over-month. Consider this for portfolio rebalancing."
              upvotes={189}
              downvotes={8}
              timestamp="5 hours ago"
              category="DEX"
            />
            <InsightCard
              author="crypto-whale.eth"
              insight="NFT marketplace activity on Base surging. Minting costs 90% lower than Ethereum. Great opportunity for creators to launch collections."
              upvotes={156}
              downvotes={5}
              timestamp="1 day ago"
              category="NFT"
            />
          </div>
        )}

        {activeTab === 'badges' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-fg mb-2">Your Badges</h2>
              <p className="text-sm text-muted mb-6">
                Earn badges by contributing valuable insights and participating in the community
              </p>
            </div>
            <BadgeShowcase />
          </div>
        )}
      </div>
    </main>
  );
}
