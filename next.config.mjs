/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // هذا للصور القديمة في تصميمك
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io', // <<-- هذا هو الإذن الجديد والمهم لصور Sanity
      },
    ],
  },
};

export default nextConfig;