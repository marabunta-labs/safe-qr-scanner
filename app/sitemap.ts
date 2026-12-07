import type { MetadataRoute } from "next";

const base = "https://secure-qr-scanner.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30");
  return [
    { url: `${base}/`, lastModified },
    { url: `${base}/privacidad`, lastModified },
  ];
}
