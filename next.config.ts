import type { NextConfig } from 'next';
import { Env } from './src/libs/Env';

const nextConfig: NextConfig = {
  devIndicators: {
    position: 'bottom-right',
  },
  poweredByHeader: false,
  reactStrictMode: true,
  reactCompiler: Env.NODE_ENV === 'production',
  experimental: {
    turbopackGc: true,
    turbopackRustReactCompiler: Env.NODE_ENV === 'production',
  },
  logging: {
    browserToTerminal: true,
  },
};

export default nextConfig;
