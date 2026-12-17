import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// 보안 헤더: 콘텐츠 보안 정책(CSP) — 이 앱은 nonce 없이 쓰는 방식 (node_modules/next/dist/docs/app/guides/content-security-policy.md)
// - 개발 중에만 'unsafe-eval'(React 디버깅용)과 Vercel 통계 디버그 스크립트 주소를 허용한다
// - frame-ancestors 'none': 다른 사이트가 이 페이지를 몰래 품지 못하게 막는다 (클릭재킹 방지)
const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""};
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data:;
  font-src 'self';
  connect-src 'self'${isDev ? " ws:" : ""};
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  ${isDev ? "" : "upgrade-insecure-requests;"}
`;

const securityHeaders = [
  { key: "Content-Security-Policy", value: cspHeader.replace(/\s{2,}/g, " ").trim() },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 응답에 "X-Powered-By: Next.js"를 붙이지 않는다 (사용 기술을 굳이 알리지 않기)
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
