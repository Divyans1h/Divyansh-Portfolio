import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Injects canonical / og:url / og:image only when SITE_URL is known (set by the
// GitHub Actions workflow). Locally the tags are simply omitted.
function seoUrls(siteUrl: string): Plugin {
  return {
    name: "seo-urls",
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const u = siteUrl.replace(/\/?$/, "/");
      const tags = [
        `<link rel="canonical" href="${u}" />`,
        `<meta property="og:url" content="${u}" />`,
        `<meta property="og:image" content="${u}og-image.png" />`,
        `<meta name="twitter:image" content="${u}og-image.png" />`,
      ].join("\n    ");
      return html.replace("</head>", `    ${tags}\n  </head>`);
    },
  };
}

export default defineConfig({
  // Relative base works for both <user>.github.io and <user>.github.io/<repo>/
  base: "./",
  plugins: [react(), seoUrls(process.env.SITE_URL ?? "")],
  build: { sourcemap: false, chunkSizeWarningLimit: 600 },
});
