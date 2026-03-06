# Jumpard — Tech Stack

## Framework & Runtime

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | **Next.js 15** | Scaffolded via `create-onchain`; required for MiniApp manifest & webhook API |
| Language | **TypeScript** | Type safety, contract type generation |
| UI Library | **React 19** | Component-based UI for menus, HUD, overlays |
| Styling | **Tailwind CSS** | Utility-first, fast UI development, responsive |
| Package Manager | npm | Default from scaffold |

## Game Engine (Custom — No Library)

| Component | Approach |
|-----------|----------|
| Rendering | **HTML5 Canvas API** (`<canvas>` element) |
| Game Loop | **`requestAnimationFrame`** + `useRef` (outside React render cycle) |
| State | Game state in plain objects via `useRef`, not React state |
| Assets | **SVG** from Figma/Illustrator, loaded as `Image` objects for Canvas |
| Physics | Custom — gravity, velocity, collision detection (AABB) |
| Input | Touch events (mobile-first) + keyboard fallback for dev |
| Audio | **Web Audio API** for low-latency game sounds |

## Blockchain & Web3

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Chain | **Base** (L2) | Low gas, fast transactions |
| Wallet SDK | **Farcaster MiniApp SDK** | Wallet connection via Base app |
| Contract Interaction | **viem** | Contract reads/writes, encoding |
| React Hooks | **wagmi** | Wallet state, contract calls, tx management |
| UI Components | **OnchainKit** | Base-styled components |
| Randomness | **Chainlink VRF v2.5** | Verifiable on-chain randomness |
| Smart Contracts | **Solidity** | Game sessions, VRF consumer, leaderboard |
| Contract Framework | **Foundry** | Development, testing, deployment |

## Dev Tools

| Tool | Purpose |
|------|---------|
| ESLint | TypeScript/React linting |
| Prettier | Code formatting |
| TypeScript | Static type checking |
| Foundry (forge, cast, anvil) | Contract dev, test, deploy, local node |
| solhint | Solidity linting |
| prettier-solidity | Solidity formatting |

## Deployment

| Concern | Solution |
|---------|----------|
| App Hosting | **Vercel** |
| Contracts | Base mainnet + Base Sepolia (testnet) |
| MiniApp Manifest | `minikit.config.ts` → `/.well-known/miniapp-manifest.json` |
