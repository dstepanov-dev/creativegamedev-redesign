/** @type {import('next').NextConfig} */
const nextConfig = {
  // Generate a fully static `out/` folder (pure HTML/CSS/JS) for shared hosting
  // (Apache/Nginx) with no Node.js runtime required.
  output: "export",
  // Emit `/path/index.html` so deep links resolve on static hosts.
  trailingSlash: true,
  // next/image optimization needs a server; disable it for static export.
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
