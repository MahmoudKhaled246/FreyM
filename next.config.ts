import type { NextConfig } from "next";
import { resolveSiteUrl } from "./src/lib/site-url.ts";

const isSitesStaticExport = process.env.SITES_STATIC_EXPORT === "1";
const isDev = process.env.NODE_ENV === "development";
const canonicalUrl = new URL(resolveSiteUrl());
const companyHosts = ["freymcompanygroup.com", "www.freymcompanygroup.com"];
const alternateHost = companyHosts.includes(canonicalUrl.hostname)
  ? companyHosts.find((host) => host !== canonicalUrl.hostname)
  : undefined;

const connectSources = ["'self'"];
if (isDev) connectSources.push("ws:", "wss:");
try {
  const endpoint = new URL(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "");
  if (endpoint.protocol === "https:" || (isDev && endpoint.protocol === "http:")) {
    connectSources.push(endpoint.origin);
  }
} catch {
  // The default relative /api/contact endpoint is already covered by 'self'.
}

// A non-nonce policy preserves the statically generated pages and Next.js
// inline hydration scripts. External scripts, script event handlers, plugins,
// and arbitrary third-party frames are not permitted.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self' blob:",
  `connect-src ${connectSources.join(" ")}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: `${contentSecurityPolicy}; frame-src 'none'` },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self)" },
          ...(!isDev ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
        ],
      },
      ...["/contact", "/en/contact"].map((source) => ({
        source,
        headers: [{
          key: "Content-Security-Policy",
          value: `${contentSecurityPolicy}; frame-src https://www.google.com`,
        }],
      })),
    ];
  },
  images: {
    formats: ["image/webp"],
    qualities: [75, 90],
  },
  async redirects() {
    return [
      ...(alternateHost ? [{
        source: "/:path*",
        has: [{ type: "host" as const, value: alternateHost.replaceAll(".", "\\.") }],
        destination: `${canonicalUrl.origin}/:path*`,
        permanent: true,
      }] : []),
      { source: "/Home/about", destination: "/about", permanent: true },
      { source: "/About/Values", destination: "/about#values", permanent: true },
      {
        source: "/About/GM_WORD",
        destination: "/about#leadership-message",
        permanent: true,
      },
      {
        source: "/About/Why_Us",
        destination: "/about#why-us",
        permanent: true,
      },
      {
        source: "/Contact/ContactUs",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/Home/Services",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/Home/constructionProject",
        destination: "/services/construction",
        permanent: true,
      },
      {
        source: "/Home/Decoration",
        destination: "/services/interiors",
        permanent: true,
      },
      {
        source: "/Home/Generalsupplies",
        destination: "/services/supplies",
        permanent: true,
      },
      {
        source: "/Home/Soildrying",
        destination: "/services#service-list",
        permanent: true,
      },
      {
        source: "/Home/Portofilo",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/Profile/LatestWork",
        destination: "/profile#previous",
        permanent: true,
      },
      {
        source: "/Profile/CurrenttWork",
        destination: "/profile#current",
        permanent: true,
      },
      {
        source: "/Project/:path*",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/News/OurNews",
        destination: "/news",
        permanent: true,
      },
    ];
  },
};

if (isSitesStaticExport) {
  nextConfig.output = "export";
  nextConfig.trailingSlash = true;
  nextConfig.images = { unoptimized: true };
  delete nextConfig.redirects;
  // Static exports require the hosting server/CDN to supply HTTP headers.
  delete nextConfig.headers;
}

export default nextConfig;
