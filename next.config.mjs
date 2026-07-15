/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "chatgpt.com",
      "3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io",
    ],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "chatgpt.com" },
      { protocol: "https", hostname: "3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io" },
    ],
  },
};

export default nextConfig;