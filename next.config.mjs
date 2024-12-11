/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ["zmp-community.zdn.vn"],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '103.168.58.133',
        port: '8000',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
