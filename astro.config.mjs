import process from "node:process";
import { URL } from "node:url";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

// An explicit production origin prevents preview deployments from becoming canonical.
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

if (
  site &&
  (site.protocol !== "https:" ||
    site.pathname !== "/" ||
    site.search ||
    site.hash ||
    site.username ||
    site.password)
) {
  throw new Error(
    "SITE_URL must be an HTTPS origin without a path, query, credentials or fragment.",
  );
}

export default defineConfig({
  site: site?.origin,
  output: "static",
  integrations: site ? [mdx(), sitemap()] : [mdx()],
  markdown: { syntaxHighlight: false },
  fonts: [
    {
      name: "Manrope",
      cssVariable: "--font-manrope",
      provider: fontProviders.local(),
      fallbacks: ["Arial", "sans-serif"],
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
            ],
            weight: "400 700",
          },
        ],
      },
    },
    {
      name: "IBM Plex Mono",
      cssVariable: "--font-plex-mono",
      provider: fontProviders.local(),
      fallbacks: ["Courier New", "monospace"],
      options: {
        variants: [
          {
            src: [
              "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
            ],
            weight: 400,
          },
        ],
      },
    },
  ],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ],
    },
  },
});
