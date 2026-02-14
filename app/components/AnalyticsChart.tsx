'use client';

import { BarChart3 } from 'lucide-react';

export function AnalyticsChart() {
  const data = [
    { label: 'Mon', value: 65 },
    { label: 'Tue', value: 78 },
    { label: 'Wed', value: 82 },
    { label: 'Thu', value: 71 },
    { label: 'Fri', value: 88 },
    { label: 'Sat', value: 95 },
    { label: 'Sun', value: 92 },
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-surface rounded-lg p-6 border border-bg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-fg mb-1">Weekly Activity</h2>
          <p className="text-sm text-muted">User engagement across all DApps</p>
        </div>
        <BarChart3 className="w-5 h-5 text-accent" />
      </div>
      
      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((item, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full bg-bg rounded-t-md relative overflow-hidden" style={{ height: '100%' }}>
              <div 
                className="absolute bottom-0 w-full bg-accent rounded-t-md transition-all duration-300 hover:bg-accent/80"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
