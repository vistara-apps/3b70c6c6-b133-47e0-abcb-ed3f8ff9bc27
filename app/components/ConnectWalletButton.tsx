'use client';

import { Wallet } from 'lucide-react';
import { useState } from 'react';

export function ConnectWalletButton() {
  const [isConnected, setIsConnected] = useState(false);

  return (
    <button
      onClick={() => setIsConnected(!isConnected)}
      className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
    >
      <Wallet className="w-4 h-4" />
      {isConnected ? 'Connected' : 'Connect Wallet'}
    </button>
  );
}
