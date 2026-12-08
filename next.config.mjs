/** Static export: `npm run build` writes the whole site to ./out (plain HTML, CSS, JS and assets). */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: false,
  poweredByHeader: false,
};

export default nextConfig;
