/** @type {import('next').NextConfig} */
let packageJson = null;

if (process.env.NEXT_PUBLIC_CORE_WORKER) {
    packageJson = await import("./package.json", { assert: { type: "json" } });
    console.log("start build with version", packageJson.name, packageJson.version);
} else {
    console.log("start build without version");
}


const nextConfig = {
    reactStrictMode: false,
    assetPrefix: process.env.NEXT_PUBLIC_CDN_STATIC ? process.env.NEXT_PUBLIC_CDN_STATIC : undefined,
    distDir: process.env.NEXT_PUBLIC_CORE_WORKER ? `dist/${packageJson.version}/_next` : ".next",
    experimental: process.env.NEXT_PUBLIC_CORE_WORKER
        ? {
              workerThreads: true,
              cpus: parseInt(process.env.NEXT_PUBLIC_CORE_WORKER),
          }
        : undefined,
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
