import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows next/image to load admin-uploaded vehicle photos from Supabase
    // Storage's public URLs (https://<project-ref>.supabase.co/storage/v1/...).
    remotePatterns: [{ protocol: "https", hostname: "**.supabase.co" }],
    // Serve photos as-is instead of through Vercel's image optimizer. The
    // Hobby plan's monthly optimization allowance ran out (Dec 2026) and
    // Vercel then refused new image sizes with 402
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED, leaving car photos blank.
    // Keep uploads web-sized (JPEG, ~1080px, under ~300 KB). On a Pro plan
    // this can be removed to get per-screen resizing back.
    unoptimized: true,
  },
  // The PDF invoice (src/lib/invoices/pdf.ts) reads the logo from disk, so
  // ship it with every server function that can send one.
  outputFileTracingIncludes: {
    "/*": ["./public/images/Kifaru-logo.png"],
  },
};

export default nextConfig;
