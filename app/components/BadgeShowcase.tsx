'use client';

import { Award, Lock } from 'lucide-react';

interface Badge {
  id: string;
  name: string;
  description: string;
  earned: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

const badges: Badge[] = [
  {
    id: '1',
    name: 'DeFi Expert',
    description: 'Contributed 50+ valuable DeFi insights',
    earned: true,
    rarity: 'epic',
  },
  {
    id: '2',
    name: 'Early Adopter',
    description: 'One of the first 100 users',
    earned: true,
    rarity: 'legendary',
  },
  {
    id: '3',
    name: 'NFT Analyst',
    description: 'Analyzed 25+ NFT collections',
    earned: true,
    rarity: 'rare',
  },
  {
    id: '4',
    name: 'Community Leader',
    description: 'Earned 1000+ upvotes on insights',
    earned: false,
    rarity: 'epic',
  },
  {
    id: '5',
    name: 'Data Wizard',
    description: 'Created 100+ analytical reports',
    earned: false,
    rarity: 'legendary',
  },
  {
    id: '6',
    name: 'Trend Spotter',
    description: 'Identified 10+ emerging trends',
    earned: false,
    rarity: 'rare',
  },
];

const rarityColors = {
  common: 'from-gray-400 to-gray-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-yellow-400 to-orange-600',
};

export function BadgeShowcase() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className={`bg-surface rounded-lg p-6 border transition-all ${
            badge.earned
              ? 'border-accent/30 hover:border-accent/50'
              : 'border-bg opacity-60'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className={`w-16 h-16 rounded-lg bg-gradient-to-br ${
                rarityColors[badge.rarity]
              } flex items-center justify-center ${
                !badge.earned && 'opacity-40'
              }`}
            >
              {badge.earned ? (
                <Award className="w-8 h-8 text-white" />
              ) : (
                <Lock className="w-8 h-8 text-white" />
              )}
            </div>
            <span
              className={`px-2 py-1 text-xs font-medium rounded-full ${
                badge.earned
                  ? 'bg-accent/10 text-accent'
                  : 'bg-bg text-muted'
              }`}
            >
              {badge.rarity}
            </span>
          </div>
          
          <h3 className="text-base font-semibold text-fg mb-2">{badge.name}</h3>
          <p className="text-sm text-muted">{badge.description}</p>
          
          {badge.earned ? (
            <button className="mt-4 w-full px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
              View on Chain
            </button>
          ) : (
            <button className="mt-4 w-full px-4 py-2 bg-bg text-muted rounded-lg text-sm font-medium cursor-not-allowed">
              Not Earned Yet
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
