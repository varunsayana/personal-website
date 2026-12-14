import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const previewCMS = process.env.NODE_ENV === "development"
  ? process.env.PORTFOLIO_CMS_URL
  : undefined;

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: previewCMS
        ? [{
            source: "/api/media/file/:path*",
            destination: new URL("/api/media/file/:path*", previewCMS).href,
          }]
        : [],
    };
  },
  async redirects() {
    return process.env.DATABASE_URL
      ? []
      : [{ source: "/admin/:path*", destination: "/", permanent: false }];
  },
  images: {
    localPatterns: [
      { pathname: "/api/media/file/**" },
      { pathname: "/**", search: "" },
    ],
  },
};

export default withPayload(nextConfig);
