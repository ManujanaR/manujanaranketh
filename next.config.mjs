/** @type {import('next').NextConfig} */
const basePath = process.env.GITHUB_ACTIONS ? "/manujanaranketh" : "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
