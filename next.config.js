/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: Next.js builds a plain "out/" folder of HTML/CSS/JS.
  // This is what lets the site deploy on Netlify with zero server config.
  output: 'export',
  images: {
    // Static export can't use Next's on-the-fly image optimizer,
    // so images are served as-is. Fine for a portfolio-sized image set.
    unoptimized: true,
  },
};

module.exports = nextConfig;
