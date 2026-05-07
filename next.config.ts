import type { NextConfig } from "next";
import { createContentSecurityPolicy } from "./lib/security-headers";

const csp = createContentSecurityPolicy({
  isDevelopment: process.env.NODE_ENV !== "production"
});

const isGithubPages = process.env.GITHUB_PAGES === "true";
const githubRepositoryName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] || "nash-service-1-landing";
const githubPagesBasePath =
  process.env.GITHUB_PAGES_BASE_PATH || `/${githubRepositoryName}`;

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? githubPagesBasePath : undefined,
  trailingSlash: isGithubPages ? true : undefined,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isGithubPages
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self), payment=()"
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains"
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin"
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin"
          }
        ]
      }
    ];
  }
};

export default nextConfig;
