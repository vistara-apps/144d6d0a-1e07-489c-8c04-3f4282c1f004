# RoundUp Crypto - Base Mini App

Turn spare change into automated crypto investments with a social touch.

## Features

- **Automated Round-Ups**: Connect bank accounts to automatically invest spare change from purchases
- **Diversified Portfolio**: Invest across major cryptocurrencies and tokenized Real-World Assets (RWAs)
- **Goal-Based Savings**: Set personal financial goals and track progress
- **Social Groups**: Create or join groups to collaboratively save and invest
- **Tax-Optimized Harvesting**: Automated strategies to improve tax efficiency
- **Instant Swaps**: Quickly swap between different assets in your portfolio

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base Network
- **Wallet Integration**: MiniKit + OnchainKit
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety
- **UI Components**: Custom component library

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Add your API keys to `.env.local`

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

- `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- Additional API keys for Stripe, Plaid, and Coinbase integrations

## Project Structure

```
app/
├── layout.tsx          # Root layout with providers
├── page.tsx           # Dashboard page
├── goals/             # Goals management
├── social/            # Social groups
├── settings/          # User settings
└── providers.tsx      # MiniKit and OnchainKit providers

components/
├── ui/                # Reusable UI components
├── layout/            # Layout components
├── dashboard/         # Dashboard-specific components
├── goals/             # Goal-related components
└── social/            # Social features components

lib/
├── types.ts           # TypeScript type definitions
├── constants.ts       # App constants
└── utils.ts           # Utility functions
```

## Subscription Tiers

- **Free**: Limited round-ups, basic portfolio, up to 1 goal
- **Basic ($5/mo)**: Increased limits, advanced portfolio, social groups, up to 5 goals
- **Premium ($15/mo)**: All features, premium analytics, priority support, unlimited goals

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
