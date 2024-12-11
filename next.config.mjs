/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Disable CSS development-specific classnames
    config.module.rules.forEach((rule) => {
      if (rule.oneOf) {
        rule.oneOf.forEach((loader) => {
          if (
            loader.test &&
            loader.test.toString().includes('.css') &&
            loader.use
          ) {
            loader.use.forEach((u) => {
              if (u.loader && u.loader.includes('css-loader')) {
                if (u.options && u.options.modules) {
                  delete u.options.modules.auto; // Loại bỏ lớp tự động
                }
              }
            });
          }
        });
      }
    });
    return config;
  },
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
