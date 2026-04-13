import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',        // static HTML export for GitHub Pages
  trailingSlash: true,     // /zine → /zine/index.html (required for Pages routing)
  basePath: '/selicia-portfolio', // ← change this to your repo name if different
  images: {
    unoptimized: true,     // required for static export
  },
}

export default nextConfig
