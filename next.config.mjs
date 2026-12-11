/** @type {import('next').NextConfig} */
// Web/PWA normal (SSR) calisir; statik export yalnizca APK derlemesinde (CAPACITOR_EXPORT=1) acilir.
const exportForApk = process.env.CAPACITOR_EXPORT === "1";
const nextConfig = {
  ...(exportForApk ? { output: "export", trailingSlash: true } : {}),
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" }
        ]
      },
      {
        source: "/manifest.webmanifest",
        headers: [
          { key: "Content-Type", value: "application/manifest+json" },
          { key: "Cache-Control", value: "public, max-age=3600" }
        ]
      },
      {
        source: "/favicon.svg",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      },
      ...["180", "192", "512"].map(size => ({
        source: `/icon-${size}.png`,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      }))
    ];
  }
};

export default nextConfig;
