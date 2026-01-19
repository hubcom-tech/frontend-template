This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
v.10

## Testing

This project uses Vitest for unit tests.

### Commands

```bash
# Run tests in watch mode
npm run test

# Run tests once (CI mode)
npm run test:run
```

### Adding new tests

- Place test files next to source or under a `__tests__` folder.
- Supported patterns: `*.test.ts`, `*.spec.ts`, or files in `__tests__`.
- Example structure:

```
src/
  hooks/web3/
    solana.helper.ts
    __tests__/
      solana.helper.test.ts
```

### Writing a test

```ts
import { describe, it, expect } from 'vitest'
import { isValidSolanaPrivateKey } from '@/hooks/web3/solana.helper'

describe('isValidSolanaPrivateKey', () => {
  it('rejects invalid input', () => {
    expect(isValidSolanaPrivateKey('not-a-key')).toBe(false)
  })
})
```

Notes:
- Tests run in a Node environment and do not require Next.js to start.
- PostCSS is disabled in tests via `vitest.config.ts` to avoid UI build configs interfering with unit tests.