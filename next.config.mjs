/** @type {import('next').NextConfig} */

const nextConfig = {
    reactStrictMode: false,
    assetPrefix: process.env.NEXT_PUBLIC_CDN_STATIC ? process.env.NEXT_PUBLIC_CDN_STATIC : undefined,
    experimental: {
        workerThreads: true,
        cpus: 16,
    },
    // swcMinify: false,
    // eslint: {
    //   ignoreDuringBuilds: true,
    // },
    // typescript: {
    //   ignoreBuildErrors: true,
    // },
    // experimental: {
    //   runtimeJS: true,
    // },
    logging: {
        fetches: {
            fullUrl: true,
        },
    },
    images: {
        domains: ["zmp-community.zdn.vn"],
        remotePatterns: [
            {
                protocol: "http",
                hostname: "103.168.58.133",
                port: "8000",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;
