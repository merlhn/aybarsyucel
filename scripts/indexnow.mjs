// Yayından sonra çalıştırın: npm run indexnow
// Site haritasındaki tüm adresleri IndexNow ile Bing, Yandex vb. arama motorlarına bildirir
// (ChatGPT arama sonuçları büyük ölçüde Bing'den gelir). Anahtar dosyası: public/<anahtar>.txt
import { readFile } from 'node:fs/promises';

const KEY = 'fa7ea70d3797b312f04b72487b56cf4e';
const xml = await readFile(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error('dist/sitemap-0.xml boş; önce npm run build');
const host = new URL(urls[0]).host;
if (host.includes('ornek-alanadi')) throw new Error('Önce astro.config.mjs içindeki alan adını güncelleyin.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} adres gönderildi → ${res.status} ${res.statusText}`);
