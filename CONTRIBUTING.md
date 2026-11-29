# Contributing to ShieldGive

Thank you for considering a contribution to ShieldGive. ShieldGive is a privacy-first donation platform: donors give via Zcash shielded transactions, and an automated agent verifies the payment and mints a proof-of-donation NFT on Solana. Contributions of any size are welcome — bug reports, documentation, and code.

ShieldGive is released under the [MIT License](LICENSE). By contributing, you agree that your contributions will be licensed under the same terms.

## Code of Conduct

This project follows the [ZCG Code of Conduct](https://forum.zcashcommunity.com/t/zcg-code-of-conduct/41787). Please be respectful and constructive in all interactions.

## Process reference

We follow the process conventions of the [librustzcash CONTRIBUTING guide](https://github.com/zcash/librustzcash/blob/main/CONTRIBUTING.md) as our primary reference — in particular its guidance on commit messages, branch history, pull-request review, and merge workflow. The language-specific style rules there are for Rust; for ShieldGive's TypeScript code, follow the style rules below instead.

## Getting started

Prerequisites: Node.js 20 or later.

```sh
git clone https://github.com/wadezigh96/ShieldGive.git
cd ShieldGive
npm run install:all
cp backend/.env.example backend/.env
```

Run the backend and the frontend (two terminals):

```sh
npm run dev:backend    # backend + agent on http://localhost:3001
npm run dev:frontend   # frontend on http://localhost:5173
```

The public demo runs in demo mode by default (mock Zcash/Solana). Live mode is configured via `backend/.env`; see [docs/LIVE_SETUP.md](docs/LIVE_SETUP.md). For live-mode testing, use regtest (Zcash) and devnet (Solana) only — never mainnet keys or funds.

## How to contribute

1. **Find or open an issue** describing the bug or the change. For larger features, please discuss the approach in an issue first so work does not go in the wrong direction.
2. **Create a branch from `main`** named after the change, for example `fix/agent-retry` or `docs/setup-guide`.
3. **Keep pull requests small and focused** — one concern per PR. A PR description should say what changed, why, and how it was verified.
4. **Verify before opening a PR:**
   - Backend: `cd backend && npm run typecheck` must pass with no errors.
   - Whole project: `npm run build` from the repository root must pass.
   - There is no automated test suite yet. Verify your change manually (run the backend in demo mode and the frontend dev server, exercise the changed flow) and describe the manual verification steps in your PR.
5. **Keep the demo honest.** The public demo must stay clearly labeled demo mode whenever it is not using live chains. Do not present mock results as live on-chain results.

## Code style

- TypeScript, strict mode. Keep the compiler clean: no unused variables, no implicit `any` where a real type fits.
- Match the style of the surrounding code (2-space indent, single quotes, semicolons).
- Prefer small, named functions over clever one-liners. The agent pipeline is intentionally a simple deterministic sequence (poll → validate → mint); keep it that way unless an issue says otherwise.
- Do not add new dependencies without a reason stated in the PR. The backend is intentionally dependency-light.

## Commit messages

Write commit messages in the imperative mood with a short subject line (under 72 characters), following the [librustzcash commit-message guidance](https://github.com/zcash/librustzcash/blob/main/CONTRIBUTING.md#commit-messages). Examples:

- `Add retry with backoff to the mint step`
- `Fix gallery total when a donation has no memo`
- `Document live-mode setup for testnet`

## Security

ShieldGive handles money-movement-adjacent data, so key handling is the most important rule in this file:

- **Never commit secrets.** No Solana private keys, no Zcash spending keys, no API tokens — not in code, not in tests, not in screenshots.
- The agent only ever needs a **viewing key**, never a spending key. Viewing keys go in `backend/.env` (gitignored), never in committed files.
- Use **regtest / devnet keys only** in documentation and examples. Mainnet keys must never appear anywhere in this repository.
- If you find a security issue, please open a GitHub issue titled `[SECURITY]` with minimal detail and no exploit steps, so it can be handled before any public discussion.

## Questions

Open a GitHub issue with your question.
