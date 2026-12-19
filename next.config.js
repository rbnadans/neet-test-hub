// BASE_PATH is set only for GitHub Pages (e.g. "/neet-test-hub").
// Leave it unset for Hostinger or a custom domain.
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: "export",       // plain static files in /out
  trailingSlash: true,    // /mock-tests/ -> mock-tests/index.html
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // used for <img> paths
};
