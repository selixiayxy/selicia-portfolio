import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/selicia-portfolio',
  env: {
    NEXT_PUBLIC_BASE_PATH: process.env.NODE_ENV === 'production' ? '/selicia-portfolio' : '',
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
