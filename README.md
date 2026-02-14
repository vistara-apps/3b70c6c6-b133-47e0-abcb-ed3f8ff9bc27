# Web3 Analytics Socialized

Turn web analytics into shareable, actionable, and community-driven insights on Base.

## Features

- 📊 **Collaborative Metrics Review**: Community-driven analytical insights
- 🏆 **Identity-Bound Badges**: Earn NFT badges for expertise
- ⚡ **Frame-Native Actions**: Execute onchain transactions from insights
- 📈 **Ritualized Tracking**: Daily/weekly performance summaries

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base integration
- Farcaster MiniKit for social features
- Tailwind CSS with Coinbase theme
- TypeScript

## Base Mini App Integration

This app is built as a Farcaster Mini App with full Base blockchain integration:

- Wallet connection via OnchainKit
- Gas-sponsored transactions via Paymaster
- NFT badge minting on Base
- Social sharing via Farcaster Frames
- Identity resolution with Basename support

## License

MIT
