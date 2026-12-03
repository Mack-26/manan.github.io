import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  // LearnPool was renamed Horizon; keep links already shared working.
  async redirects() {
    return [
      { source: '/projects/learnpool', destination: '/projects/horizon', permanent: true },
      // The home page is the about page now.
      { source: '/about', destination: '/', permanent: true },
      // Posts moved from /blog to /writing.
      { source: '/blog', destination: '/writing', permanent: true },
      // Removed post: send old links to the list, not a 404. Must come before /blog/:slug.
      { source: '/blog/battery-ml-analysis', destination: '/writing', permanent: true },
      { source: '/writing/battery-ml-analysis', destination: '/writing', permanent: true },
      { source: '/blog/:slug', destination: '/writing/:slug', permanent: true },
      // The old VLM research card now lives on the Research page.
      { source: '/projects/vlm-research', destination: '/research', permanent: true },
    ];
  },
};

export default nextConfig;
