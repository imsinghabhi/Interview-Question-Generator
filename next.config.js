/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // Empty turbopack config to silence the warning
    // PDF.js works fine with Turbopack without special configuration
    turbopack: {},
};

module.exports = nextConfig;
