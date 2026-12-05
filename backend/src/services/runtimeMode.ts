/**
 * Runtime mode resolution shared by storage, chain integrations, and startup
 * validation.
 *
 * Live production fails closed: PostgreSQL (DATABASE_URL) and real chain
 * configuration are required. The only production exception is an explicit
 * public demo: SHIELDGIVE_DEMO_MODE=true together with ZCASH_MODE=mock and
 * SOLANA_MODE=mock. Missing configuration alone never selects demo mode, and
 * the demo flag never unlocks in-memory storage for a live integration.
 */
export function isMockZcashMode(env: NodeJS.ProcessEnv = process.env): boolean {
  return (
    env.ZCASH_MODE === "mock" ||
    !env.ZCASH_RPC_URL ||
    !env.CAMPAIGN_SHIELDED_ADDRESS ||
    env.CAMPAIGN_SHIELDED_ADDRESS.startsWith("zs1demo")
  );
}

export function isMockSolanaMode(env: NodeJS.ProcessEnv = process.env): boolean {
  return (
    env.SOLANA_MODE === "mock" ||
    !env.SOLANA_PRIVATE_KEY ||
    env.SOLANA_PRIVATE_KEY === "mock"
  );
}

export function isExplicitDemoMode(env: NodeJS.ProcessEnv = process.env): boolean {
  return (
    env.SHIELDGIVE_DEMO_MODE === "true" &&
    env.ZCASH_MODE === "mock" &&
    env.SOLANA_MODE === "mock"
  );
}
