/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Widths for full-width / percentage-width images (hero, banners, carousels, lightbox).
    // 1920 caps the lightbox and hero on retina desktops; nothing on the site needs 2048/3840.
    deviceSizes: [640, 828, 1200, 1920],
    // Widths for fixed-size or narrow images (lightbox thumbnails at 56px, ~320–480px grid cells at 1x).
    imageSizes: [64, 128, 256, 384],
    // One format = one cached variant per width instead of several.
    // AVIF is typically 20–30% smaller than WebP, which directly reduces cache-read units.
    formats: ["image/avif"],
    // Cache optimized images for 1 year. NOTE: if you replace a photo, give it a new
    // filename, otherwise the old optimized version can be served until it expires.
    minimumCacheTTL: 31536000,
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ]
  },
  skipTrailingSlashRedirect: true,
}

export default nextConfig
