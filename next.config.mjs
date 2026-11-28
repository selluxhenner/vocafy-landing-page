/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is served as static files by nginx on the owner's server (see README).
  output: "export",
  // No trailing slash: /preise is written as preise.html and served by `try_files $uri $uri.html`.
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
