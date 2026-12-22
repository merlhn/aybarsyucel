// Aybars Yücel'in tek kişi (Person) tanımı: tüm sayfalarda aynı @id (#aybars) ile kullanılır.
// Yapay zekâ ve arama motorlarının "Aybars Yücel" varlığını tutarlı tanıması için olgular yalnızca burada tutulur
// (Base.astro schema'sı, /sanatci ProfilePage'i, SEO sayfalarının yazar kutusu ve /llms.txt buradan okur).
import { SITE } from '../config';

export const PERSON = {
  name: 'Aybars Yücel',
  jobTitle: 'Muralist ve seramik sanatçısı',
  since: 2013,
  facts: [
    '2013’ten bu yana 6 ülkede 300’ü aşkın duvar resmi ve kamusal sanat çalışması',
    'TRT “İzler ve Çizgiler” belgeselinde konuk sanatçı',
    'TEDx Eskişehir konuşmacısı',
    'Kişisel sergiler: Mama (Eskişehir, 2019), Ne Kaldı?',
  ],
  bio: 'Aybars Yücel, 2013’ten bu yana Türkiye’de ve yurt dışında 6 ülkede 300’ü aşkın duvar resmi yapmış bir muralist ve seramik sanatçısıdır. Bina cepheleri, okullar, kafeler, oteller ve evler için mekâna özel duvar resmi ve grafiti yapıyor; elde boyanmış seramik pano, mozaik ve tuval tablolar üretiyor, seramik, mozaik ve resim atölyeleri düzenliyor.',
  knowsAbout: ['Mural', 'Duvar resmi', 'Grafiti', 'Grafiti yazısı', '3 boyutlu duvar resmi', 'Seramik pano', 'El yapımı seramik karo', 'Seramik sanatı', 'Seramik heykel', 'Mozaik', 'Mozaik tablo', 'Tuval resim', 'Sanat atölyesi'],
  press: [
    { name: 'Hürriyet Pazar: “Sanatın herkes tarafından görülebilir ve ulaşılabilir olması gerek”', url: 'https://www.hurriyet.com.tr/kelebek/hurriyet-pazar/sanatin-herkes-tarafindan-gorulebilir-ve-ulasilabilir-olmasi-gerek-43028519' },
    { name: 'ListeList söyleşisi', url: 'https://listelist.com/aybars-yucel' },
    { name: 'TEDx Eskişehir: Limit ve Limitsizlik', url: 'https://www.ted.com/tedx/events/50323' },
  ],
};

export const personSchema = (site: URL | string | undefined) => {
  const base = (site ?? '/').toString();
  return {
    '@type': 'Person',
    '@id': `${base}#aybars`,
    name: PERSON.name,
    jobTitle: PERSON.jobTitle,
    description: PERSON.bio,
    url: new URL('/sanatci', base).toString(),
    image: new URL('/img/sanatci/hero-portre-renkli-duvar.webp', base).toString(),
    birthPlace: 'İstanbul',
    homeLocation: { '@type': 'Place', name: 'Gelibolu, Çanakkale' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Eskişehir Osmangazi Üniversitesi' }, { '@type': 'CollegeOrUniversity', name: 'Selçuk Üniversitesi' }],
    nationality: { '@type': 'Country', name: 'Türkiye' },
    hasOccupation: [{ '@type': 'Occupation', name: 'Muralist' }, { '@type': 'Occupation', name: 'Seramik sanatçısı' }],
    knowsAbout: PERSON.knowsAbout,
    worksFor: { '@id': `${base}#isletme` },
    sameAs: [SITE.instagram, SITE.linkedin],
    subjectOf: PERSON.press.map((p) => ({ '@type': 'CreativeWork', name: p.name, url: p.url })),
  };
};
