# Jumpard — Project Overview

## What is Jumpard?

Jumpard is a Flappy Bird-inspired 2D game wh extended mechanics, built as a **Base MiniApp** embedded in the Base (Coinbase) wallet app. It integrates on-chain features including a leaderboard, Chainlink VRF randomness, and smart contracts on the Base chain.

## Platform

- **Base MiniApp** — runs inside the Base wallet app as an embedded webview
- **Farcaster MiniApp SDK** — handles wallet connection, user identity, and app lifecycle
- Players access the game directly through the Base app — no separate wallet connection UI needed

## Core Concept

1. Player connects via Base wallet (automatic in MiniApp context)
2. Game session is initiated on-chain — Chainlink VRF is called to generate a random seed
3. Player waits briefly for VRF callback
4. Game starts with the VRF seed determining randomized elements (pipe patterns, power-ups, obstacles, etc.)
5. Player plays the game (flap, dodge, interact with extended mechanics)
6. Score is submitted on-chain to the leaderboard
7. Gas for leaderboard submission is optional (player choice)

## Key Differentiators from Flappy Bird

- Extended game mechanics (TBD — to be designed in detail)
- On-chain randomness via Chainlink VRF (verifiably fair)
- On-chain leaderboard on Base
- Vector art style (SVG assets from Figma/Illustrator)
- Sound effects and difficulty progression
- Start screen, game over screen, high score display

## Status

- Project bootstrapped with `create-onchain` (Next.js + OnchainKit + MiniKit)
- Core dependencies installed (viem, wagmi, Farcaster MiniApp SDK)
- Architecture and game design in planning phase
