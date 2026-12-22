import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Sitenin asıl adresi. Kök alan adı buraya Cloudflare Redirect Rule ile yönlenir (wrangler.jsonc'deki nota bakın).
// SITE bir workers.dev adresi olursa site 'noindex' kalır (src/layouts/Base.astro).
const SITE = 'https://www.aybarsyucel.com';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// Derleme sonunda: /img/ altındaki her <img>'ye gerçek width/height yazılır. Tarayıcı yeri önceden ayırır,
// sayfa yüklenirken içerik kaymaz (Core Web Vitals: CLS). Görünüm CSS ile belirlendiği için değişmez.
const imageDimensions = () => ({
  name: 'gorsel-olculeri',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const size = new Map();
      const dims = async (src) => {
        if (!size.has(src)) size.set(src, await sharp(join(root, decodeURI(src))).metadata().then((m) => [m.width, m.height]).catch(() => null));
        return size.get(src);
      };
      const walk = async (d) => (await readdir(d, { withFileTypes: true })).flatMap((e) => (e.isDirectory() ? [] : e.name.endsWith('.html') ? [join(d, e.name)] : []));
      for (const f of await walk(root)) {
        let html = await readFile(f, 'utf8');
        const tags = [...html.matchAll(/<img [^>]*?src="(\/img\/[^"]+)"[^>]*>/g)].filter((m) => !/\s(width|height)=/.test(m[0]));
        for (const m of tags) {
          const d = await dims(m[1]);
          if (d) html = html.replace(m[0], m[0].replace('<img ', `<img width="${d[0]}" height="${d[1]}" `));
        }
        await writeFile(f, html);
      }
    },
  },
});

// Derleme sonunda: her sayfadaki proje fotoğraflarını sitemap-images.xml'e yazar (Google Görseller)
// ve robots.txt'yi site adresiyle üretir.
const imageSitemap = () => ({
  name: 'gorsel-sitemap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = [];
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const p = join(d, e.name);
          if (e.isDirectory()) await walk(p);
          else if (e.name.endsWith('.html') && !e.name.startsWith('404')) files.push(p);
        }
      };
      await walk(root);
      const urls = [];
      for (const f of files.sort()) {
        const html = await readFile(f, 'utf8');
        // Geçici workers.dev adresinde her sayfa noindex; o durumda yalnızca 404 atlanır, böylece dosya alan adına geçmeden de dolu ve doğrulanabilir olur.
        if (!/\.(workers|pages)\.dev/.test(SITE) && html.includes('content="noindex')) continue;
        const loc = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
        if (!loc) continue;
        const seen = new Set();
        const imgs = [];
        for (const m of html.matchAll(/<img [^>]*?src="(\/img\/[^"]+)"[^>]*?alt="([^"]*)"/g)) {
          const src = m[1];
          if (seen.has(src) || !m[2]) continue;
          seen.add(src);
          imgs.push(`    <image:image><image:loc>${SITE}${src}</image:loc><image:caption>${esc(unesc(m[2]))}</image:caption></image:image>`);
        }
        if (imgs.length) urls.push(`  <url>\n    <loc>${loc}</loc>\n${imgs.join('\n')}\n  </url>`);
      }
      await writeFile(join(root, 'sitemap-images.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`);
      // Yapay zekâ arama tarayıcıları açıkça davetli (LLM görünürlüğü).
      const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
      await writeFile(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\n${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${SITE}/sitemap-index.xml\nSitemap: ${SITE}/sitemap-images.xml\n`);
    },
  },
});

export default defineConfig({
  site: SITE,
  integrations: [
    // lastmod yazılmaz: her derlemede tüm sayfalar "değişti" görünmesin (Google bu alana güvenmeyi bırakır).
    sitemap(),
    imageDimensions(),
    imageSitemap(),
  ],
  trailingSlash: 'never',
  build: { format: 'file' },
});
