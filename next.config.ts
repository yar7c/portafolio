import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Las reglas para agentes están en CLAUDE.md: que `next dev` no escriba otras.
  agentRules: false,
  poweredByHeader: false,
};

export default nextConfig;
