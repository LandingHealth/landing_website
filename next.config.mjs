import path from "node:path";
import { fileURLToPath } from "node:url";
import svelteConfig from "./svelte.config.mjs";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// The site loads everything from its own address, and PostHog runs through /ingest. Pages are prerendered, so the inline
// scripts Next.js writes can carry no nonce and need 'unsafe-inline'. `next dev` also needs 'unsafe-eval'.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig = {
  skipTrailingSlashRedirect: true,
  // Room for a resume up to resumeMaxBytes plus the text answers. Vercel caps function request bodies at 4.5 MB.
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
  headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  redirects() {
    return [
      { source: "/apply", destination: "/careers#apply", permanent: false },
      { source: "/schedule", destination: "https://calendly.com/landinghealth", permanent: false },
      { source: "/revenue", destination: "/#calculator", permanent: false },
      { source: "/safesock", destination: "/", permanent: false },
      { source: "/company", destination: "/", permanent: false },
      { source: "/resources/clinic-planning", destination: "/revenue", permanent: true },
      { source: "/devices", destination: "/", permanent: true },
      { source: "/integration", destination: "/getting-started", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/team", destination: "/careers", permanent: true },
    ];
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svelte(?:\.js)?$/,
      use: {
        loader: "svelte-loader",
        options: {
          preprocess: svelteConfig.preprocess,
          hotReload: false,
        },
      },
    });

    config.module.rules.push({
      test: /node_modules\/svelte\/.*\.mjs$/,
      resolve: { fullySpecified: false },
    });

    config.resolve.extensions.push(".svelte");
    config.resolve.conditionNames.unshift("svelte");
    config.resolve.alias.$lib = path.join(projectRoot, "src/lib");

    return config;
  },
};

export default nextConfig;
