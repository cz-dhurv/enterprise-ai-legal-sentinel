/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
        // Handle canvas for pdfjs-dist
        if (!isServer) {
            config.resolve.alias.canvas = false;
        }
        return config;
    },
};

module.exports = nextConfig;
