// /llms.txt ve /llms-full.txt içerikleri: yapay zekâ araçlarına sitenin kime ait olduğunu, olguları ve sayfaları
// sade Markdown olarak anlatır. Kaynak: src/data/seo.ts ve src/data/person.ts (sayfa değişince kendiliğinden güncellenir).
import { SITE } from '../config';
import { PERSON } from './person';
import { seoGroups, seoPages, SEO_PUBLISHED, type SeoPage } from './seo';

const main = [
  { href: '/', t: 'Ana sayfa', d: 'Aybars Yücel’in sitesine giriş: sanatçı, duvar sanatı ve özel üretimler.' },
  { href: '/sanatci', t: 'Sanatçı', d: 'Biyografi, sergiler, atölyeler, sosyal sorumluluk projeleri, basın, portfolyo ve CV.' },
  { href: '/mural', t: 'Grafiti – Duvar sanatı', d: 'Okul, otel, kafe, belediye, mağaza ve bina cephesi için yapılmış duvar resmi, grafiti ve mural projeleri; referanslar ve teklif formu.' },
  { href: '/eserler', t: 'Özel üretimler', d: 'Elde boyanmış seramik karo ve panolar, el yapımı mozaikler, sprey kutuları; sipariş formu.' },
  { href: '/iletisim', t: 'İletişim', d: 'Telefon, WhatsApp, e-posta ve iletişim formu.' },
];

export const llmsTxt = (site: string) => {
  const u = (p: string) => new URL(p, site).toString();
  return [
    `# ${PERSON.name}`,
    '',
    `> ${PERSON.bio}`,
    '',
    '## Temel bilgiler',
    '',
    `- Meslek: ${PERSON.jobTitle}`,
    ...PERSON.facts.map((f) => `- ${f}`),
    '- Hizmetler: duvar resmi, mural, grafiti ve grafiti yazısı, 3 boyutlu duvar resmi; özel üretim seramik pano ve el yapımı seramik karo (tezgâh arası dahil), seramik heykel; mozaik pano ve mozaik tablo; kişiye özel tuval tablo; herkese açık ve kurumlara özel seramik, mozaik, resim ve duvar boyama atölyeleri',
    '- Hizmet bölgesi: Türkiye geneli ve yurt dışı',
    '- Fiyat: her iş mekâna ve isteğe özel; sitede fiyat listesi yok, teklif ölçü ve fotoğrafa göre veriliyor',
    `- İletişim: telefon ve WhatsApp ${SITE.phoneDisplay}, e-posta ${SITE.email}, Instagram ${SITE.instagram}, LinkedIn ${SITE.linkedin}`,
    '',
    '## Ana sayfalar',
    '',
    ...main.map((m) => `- [${m.t}](${u(m.href)}): ${m.d}`),
    '',
    ...seoGroups.flatMap((g) => [`## ${g.label}`, '', ...g.pages.map((p) => `- [${p.nav}](${u('/' + p.slug)}): ${p.description}`), '']),
    '## Optional',
    '',
    `- [Tüm rehberlerin tam metni](${u('/llms-full.txt')}): yukarıdaki sayfaların tamamı, sade metin olarak`,
    '',
  ].join('\n');
};

const pageMd = (p: SeoPage, site: string) => {
  const out = [`# ${p.h1}`, '', `URL: ${new URL('/' + p.slug, site)}`, `Yazar: ${PERSON.name}, ${PERSON.jobTitle}`, `Güncelleme: ${p.updated ?? p.published ?? SEO_PUBLISHED}`, '', `> ${p.summary}`, '', p.lead, ''];
  for (const s of p.sections) {
    out.push(`## ${s.h}`, '', ...s.p.flatMap((t) => [t, '']));
    if (s.list) out.push(...s.list.map((l) => `- ${l}`), '');
    if (s.table) out.push(`| ${s.table.head.join(' | ')} |`, `| ${s.table.head.map(() => '---').join(' | ')} |`, ...s.table.rows.map((r) => `| ${r.join(' | ')} |`), '');
  }
  out.push('## Sıkça sorulan sorular', '', ...p.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']));
  if (p.sources) out.push('## Kaynaklar', '', ...p.sources.map((x) => `- [${x.label}](${x.href})`), '');
  return out.join('\n');
};

export const llmsFullTxt = (site: string) =>
  [`# ${PERSON.name} — rehberler ve hizmet sayfaları`, '', `> ${PERSON.bio}`, '', ...seoPages.map((p) => pageMd(p, site) + '\n---\n')].join('\n');
