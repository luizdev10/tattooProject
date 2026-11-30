import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from "@tailwindcss/vite";

// Endereço público do site. Para trocar (ex.: domínio próprio), defina
// VITE_SITE_URL nas variáveis de ambiente da Cloudflare ou num arquivo .env.
const SITE_PADRAO = "https://pedromenezestattoo.pedromenezestatto61.workers.dev";
const ROTAS = [
  { path: "/", changefreq: "monthly", priority: "1.0" },
  { path: "/politicas-de-privacidade", changefreq: "yearly", priority: "0.3" },
];

function siteUrl(site) {
  return {
    name: "site-url",
    transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", site),
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
      });
      const urls = ROTAS.map(
        (r) => `  <url>\n    <loc>${site}${r.path}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      ).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const site = (env.VITE_SITE_URL || SITE_PADRAO).replace(/\/+$/, "");

  return {
    plugins: [
      react(),
      tailwindcss(),
      siteUrl(site),
    ],
  };
});
