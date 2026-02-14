'use client';

import { ThumbsUp, ThumbsDown, MessageCircle, Share2 } from 'lucide-react';
import { useState } from 'react';

interface InsightCardProps {
  author: string;
  insight: string;
  upvotes: number;
  downvotes: number;
  timestamp: string;
  category: string;
}

export function InsightCard({ 
  author, 
  insight, 
  upvotes, 
  downvotes, 
  timestamp, 
  category 
}: InsightCardProps) {
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);

  return (
    <div className="bg-surface rounded-lg p-6 border border-bg hover:border-accent/30 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-sm font-medium text-accent">
              {author.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-fg">{author}</p>
            <p className="text-xs text-muted">{timestamp}</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
          {category}
        </span>
      </div>

      <p className="text-sm text-fg leading-relaxed mb-4">{insight}</p>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setVoted(voted === 'up' ? null : 'up')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
            voted === 'up'
              ? 'bg-accent text-white'
              : 'bg-bg text-muted hover:text-fg hover:bg-bg/80'
          }`}
        >
          <ThumbsUp className="w-4 h-4" />
          <span className="text-sm font-medium">{upvotes + (voted === 'up' ? 1 : 0)}</span>
        </button>
        
        <button
          onClick={() => setVoted(voted === 'down' ? null : 'down')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
            voted === 'down'
              ? 'bg-red-500 text-white'
              : 'bg-bg text-muted hover:text-fg hover:bg-bg/80'
          }`}
        >
          <ThumbsDown className="w-4 h-4" />
          <span className="text-sm font-medium">{downvotes + (voted === 'down' ? 1 : 0)}</span>
        </button>

        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg text-muted hover:text-fg hover:bg-bg/80 transition-colors">
          <MessageCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Reply</span>
        </button>

        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg text-muted hover:text-fg hover:bg-bg/80 transition-colors ml-auto">
          <Share2 className="w-4 h-4" />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>
    </div>
  );
}
