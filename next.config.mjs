/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images are pre-optimised (WebP, sized for the web) before they go into the project,
    // so they're served as-is. This avoids Vercel's image-optimisation quota, which returned
    // 402 "Payment Required" once the free allowance was used up.
    unoptimized: true,
  },
};

export default nextConfig;
