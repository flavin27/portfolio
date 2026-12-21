import type { NextConfig } from 'next';
import { profile } from './src/content';

// Atalhos: flaviojorge.dev/linkedin, /github e /cv
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/linkedin', destination: profile.linkedin, permanent: false },
      { source: '/github', destination: profile.github, permanent: false },
      { source: '/cv', destination: profile.cvFile, permanent: false },
    ];
  },
};

export default nextConfig;
