/** @type {import('next').NextConfig} */
const packageJson = await import("./package.json", { assert: { type: "json" } });

console.log("start build with version", packageJson.name, packageJson.version, process.env.NEXT_PUBLIC_CORE_WORKER);

const version = packageJson.version || "1.4.3.8.5.5";

const nextConfig = {
    reactStrictMode: false,
    assetPrefix: process.env.NEXT_PUBLIC_CDN_STATIC ? process.env.NEXT_PUBLIC_CDN_STATIC : undefined,
    distDir: process.env.NEXT_PUBLIC_CORE_WORKER ? `dist/${version}/_next` : ".next",
    experimental: process.env.NEXT_PUBLIC_CORE_WORKER
        ? {
              workerThreads: true,
              cpus: parseInt(process.env.NEXT_PUBLIC_CORE_WORKER),
          }
        : undefined,
    // swcMinify: false,
    // eslint: {
    //     ignoreDuringBuilds: true,
    // },
    typescript: {
        ignoreBuildErrors: true,
    },
    // experimental: {
    //   runtimeJS: true,
    // },
    logging: {
        fetches: {
            fullUrl: true,
        },
    },
    images: {
        domains: ["zmp-community.zdn.vn", "vietnam.vn", "vrviet.vn"],
        remotePatterns: [
            {
                protocol: "http",
                hostname: "103.168.58.133",
                port: "8000",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "vietnam.vn",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "*.vietnam.vn",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "vrviet.vn",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "*.vrviet.vn",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;
