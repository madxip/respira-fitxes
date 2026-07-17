/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // ExcelJS utilitza mòduls de Node.js (fs, canvas...) que no existeixen al navegador.
  // Cal dir a webpack que els ignori quan compila per al client.
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        canvas: false,
        crypto: false,
        stream: false,
        zlib: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
