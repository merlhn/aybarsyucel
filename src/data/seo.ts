// SEO sayfaları: Google'dan trafik çekip ziyaretçiyi dönüşüm sayfalarına (/mural, /eserler) gönderir.
// Her sayfa src/pages/[slug].astro ile üretilir ve footer'daki link haritasında (SeoMap) listelenir.
// Strateji ve kelime verisi: seo-strateji.md. Kurallar: "sokak"/"devak" yok, seramik sayfalarında "fayans" yok,
// fiyat rakamı yok (yalnızca fiyatı belirleyen etkenler), ziyaretçiye "siz" diye hitap.

export type SeoGroup = 'duvar' | 'seramik' | 'mozaik' | 'sanat';

export interface SeoPage {
  slug: string;
  group: SeoGroup;
  /** Footer ve "ilgili sayfalar" listesindeki kısa ad. */
  nav: string;
  /** Google başlığı (<title>) ve açıklaması. */
  title: string;
  description: string;
  kind: 'Service' | 'Article';
  kicker: string;
  h1: string;
  lead: string;
  /** Galerinin üstündeki başlık (H2), ör. "Seramik pano örnekleri". Boşsa başlık yok. */
  gallery?: string;
  /** Grubun dönüşüm linkini bu sayfa için değiştirir (ör. atölye → /sanatci#atolyeler). */
  link?: { href: string; go: string; wa: string };
  images: { dir: string; slug: string; t: string; m: string; alt: string }[];
  /** "Kısaca" kutusu: sayfanın ana sorusunu 2–3 cümlede cevaplayan, yapay zekâ cevaplarına alıntılanacak özet. */
  summary: string;
  sections: { h: string; p: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }[];
  /** Makalelerin sonundaki dış kaynaklar (kontrol edilmiş linkler). */
  sources?: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  cta: { h: string; p: string };
  /** Yayın ve son güncelleme tarihi (YYYY-AA-GG). Boşsa SEO_PUBLISHED kullanılır. */
  published?: string;
  updated?: string;
}

/** Tüm SEO sayfalarının yazarı Aybars Yücel; ilk yayın tarihi. Bir sayfanın metni değişince o sayfaya updated yazın. */
export const SEO_PUBLISHED = '2026-12-13';

export const groups: Record<SeoGroup, { label: string; href: string; go: string; wa: string; header: 'mural' | 'eserler' | 'sanatci' | 'iletisim' }> = {
  duvar: { label: 'Duvar resmi', href: '/mural', go: 'Duvar çalışmalarımı görün', wa: 'Merhaba Aybars, duvar resmi için görüşmek istiyorum.', header: 'mural' },
  seramik: { label: 'Seramik', href: '/eserler#seramik', go: 'Seramik işlerimi görün', wa: 'Merhaba Aybars, özel üretim seramik için görüşmek istiyorum.', header: 'eserler' },
  mozaik: { label: 'Mozaik', href: '/eserler#mozaik', go: 'Mozaik işlerimi görün', wa: 'Merhaba Aybars, özel üretim mozaik için görüşmek istiyorum.', header: 'eserler' },
  sanat: { label: 'Atölye ve tablo', href: '/sanatci', go: 'Sanatçı sayfama göz atın', wa: 'Merhaba Aybars, sizinle görüşmek istiyorum.', header: 'sanatci' },
};

const m = (slug: string, t: string, mm: string, alt: string) => ({ dir: 'mural', slug, t, m: mm, alt });
const e = (slug: string, t: string, mm: string, alt: string) => ({ dir: 'eserler', slug, t, m: mm, alt });
const s = (slug: string, t: string, mm: string, alt: string) => ({ dir: 'sanatci', slug, t, m: mm, alt });

// Aynı görsel birden çok sayfada kullanılınca alt metni sayfaya göre farklılaştırmak için.
const as = <T extends { alt: string }>(img: T, alt: string): T => ({ ...img, alt });

// Sık kullanılan görseller
const G = {
  fen: m('izmir-fen-lisesi-mural', 'İzmir Fen Lisesi', 'Okul duvar resmi · İzmir', 'İzmir Fen Lisesi duvarına yapılmış İzmir temalı renkli okul duvar resmi'),
  bilnet: m('bilnet-okullari-eskisehir', 'Bilnet Okulları', 'Okul duvar resmi · Eskişehir', 'Eskişehir Bilnet Okulları için yapılmış okul duvar resmi'),
  eryaman: m('eryaman-ortaokulu-ankara', 'Eryaman Ortaokulu', 'Okul duvar resmi · Ankara', 'Ankara Eryaman Ortaokulu duvarına yapılmış mural'),
  chi: m('chi-otel-ayvalik', 'Chi Otel', 'Otel duvar resmi · Ayvalık', 'Ayvalık Chi Otel teras duvarına yapılmış kadın portresi mural'),
  junk: m('junk-vegan-kafe', 'Junk Vegan', 'Kafe duvar resmi', 'Junk Vegan kafenin iç mekân duvarına yapılmış duvar resmi'),
  paydos: m('paydos-otel', 'Paydos Otel', 'Havuz çevresi duvar resmi', 'Paydos Otel havuz çevresindeki duvara yapılmış duvar resmi'),
  ayvalik: m('ayvalik-ozel-mulk', 'Özel konut', 'Ev duvar resmi · Ayvalık', 'Ayvalık’ta özel bir konuta yapılmış duvar resmi'),
  bungalov: m('bungalov-tesisi', 'Bungalov tesisi', 'Dış cephe duvar resmi', 'Bungalov tesisinin dış cephesine yapılmış duvar resmi'),
  ankara: m('ankara-bina-cephesi-mural', 'Bina cephesi', 'Mural · Ankara', 'Ankara’da çok katlı bir binanın cephesine yapılmış büyük ölçekli mural'),
  asti: m('asti-otogar-ankara', 'AŞTİ Otogarı', 'Ankara Büyükşehir Belediyesi', 'Ankara AŞTİ otogarında uzun bir duvar boyunca yapılmış mural'),
  greenpeace: m('greenpeace-eskisehir', 'Greenpeace & Tepebaşı Belediyesi', 'Mural · Eskişehir', 'Eskişehir’de bina yan cephesine yapılmış doğa temalı mural'),
  kugulu: m('kugulu-park-cankaya', 'Kuğulu Park', 'Çankaya Belediyesi · Ankara', 'Ankara Kuğulu Park’ta yapılmış duvar resmi'),
  benetton: m('benetton-magaza', 'United Colors of Benetton', 'Mağaza duvarı', 'United Colors of Benetton mağazası için yapılmış duvar resmi'),
  saraybosna: m('saraybosna-trt', 'Saraybosna', 'TRT belgeseli', 'Saraybosna’da TRT belgeseli için boyanan mural'),
  tanzanya: m('tanzanya-mural', 'Tanzanya', 'Mural · Afrika', 'Tanzanya’da yapılmış renkli mural'),
  sigacik: m('sigacik-belediyesi', 'Sığacık', 'Belediye çalışması', 'Sığacık’ta belediye için yapılmış duvar resmi'),
  karavan: m('karavan-boyama', 'Karavan', 'Grafiti boyama', 'Sprey boya ile grafiti tarzında boyanmış karavan'),
  maske: m('surec-maskeyle-calisma', 'Maskeyle çalışma', 'Uygulama süreci', 'Duvar resmi uygulamasında maskeyle sprey boya çalışması'),
  palet: m('surec-renk-paleti', 'Renk paleti', 'Uygulama süreci', 'Duvar resmi için hazırlanmış sprey boya renk paleti'),
  vinc: m('surec-vincle-bloklama', 'Vinçle ana hatlar', 'Uygulama süreci', 'Bina cephesinde vinçle ana hatları çizilen mural'),
  detay: m('surec-detay-boyama', 'Detaylar', 'Uygulama süreci', 'Duvar resminde fırça ve spreyle detay boyama'),
  // Seramik
  karo1: e('elde-boyanmis-karolar-1', 'Elde boyanmış karolar', 'Sır altı boya', 'Elde boyanmış el yapımı seramik karolar'),
  karo2: e('elde-boyanmis-karolar-2', 'Karo seti', 'Sır altı boya', 'Elde boyanmış seramik karo seti'),
  firin1: e('firindan-cikan-karolar-1', 'Fırından yeni çıkanlar', 'Atölye', 'Fırından yeni çıkmış el yapımı seramik karolar'),
  firin2: e('firindan-cikan-karolar-2', 'Fırın rafında', 'Atölye', 'Seramik fırını rafında dizili boyalı karolar'),
  masa: e('karo-kafe-masasi', 'Karo kafe masası', 'Lacivert desenli karolar', 'Lacivert desenli el yapımı seramik karolarla kaplı kafe masası'),
  ege: e('ege-mutfagi-pirinc-musluk', 'Ege mutfağı', 'Tezgâh arası seramik pano', 'Ege mutfağında tezgâh arasına uygulanmış el yapımı seramik pano'),
  pencere: e('istanbul-penceresi-karo', 'Pencere denizliği', 'İstanbul', 'İstanbul’da pencere denizliğine uygulanmış desenli seramik karolar'),
  kahve: e('kahve-kosesi-karo', 'Kahve köşesi', 'Tezgâh arası karolar', 'Kahve köşesinde tezgâh arasına uygulanmış elde boyanmış karolar'),
  gelibolu: e('gelibolu-cini-seridi', 'Pencere kenarı karo şeridi', 'Gelibolu', 'Gelibolu’da pencere kenarına uygulanmış çini desenli seramik şerit'),
  nostalji: e('ege-mutfagi-nostaljik', 'Nostaljik mutfak', 'Ocak arkası seramik pano', 'Nostaljik mutfakta ocak arkasına uygulanmış seramik duvar panosu'),
  gunes: e('gunesli-mutfak-karo', 'Güneşli mutfak', 'Lavabo arkası karolar', 'Güneşli bir mutfakta lavabo arkasına uygulanmış el yapımı karolar'),
  cay: e('cay-kosesi-karo', 'Çay köşesi', 'Tezgâh arası karolar', 'Çay köşesinde tezgâh arasına uygulanmış desenli seramik karolar'),
  lavabo: e('ege-evi-lavabo', 'Taş lavabo', 'Ege evi', 'Ege evinde taş lavabo çevresine uygulanmış el yapımı seramik karolar'),
  hic: s('ne-kaldi-hic-karolar', 'Ne Kaldı?', 'Kişisel sergi', 'Aybars Yücel’in Ne Kaldı? sergisinden seramik karo çalışması'),
  atolye: s('atolye-cocuklar', 'Atölye', 'Çocuklarla çalışma', 'Aybars Yücel’in çocuklarla yaptığı sanat atölyesi'),
  boyama: s('cocuklarla-boyama', 'Birlikte üretmek', 'Atölye', 'Atölyede çocuklarla birlikte boyama çalışması'),
  // Mozaik
  coffee: e('coffee-mozaik-pano', 'COFFEE panosu', 'Kafe için mozaik pano', 'Kafe için el yapımı seramik parçalardan COFFEE yazılı mozaik pano'),
  no49: e('mozaik-kapi-numarasi-49', 'Kapı numarası 49', 'Çiçekli mozaik', 'Çiçek motifli el yapımı mozaik kapı numarası 49'),
  no113: e('mozaik-kapi-numarasi-113', 'Kapı numarası 113', 'Çiçekli mozaik', 'Çiçek motifli el yapımı mozaik kapı numarası 113'),
  sutun: e('cicekli-mozaik-sutun', 'Çiçekli sütun', 'Dış mekân mozaiği', 'Dış mekânda çiçek desenli mozaikle kaplanmış sütun'),
  pizza: e('mozaik-pizza-firini', 'Pizza fırını', 'Bahçe mozaiği', 'Bahçedeki pizza fırınının mozaikle kaplanmış ön yüzü'),
  havuz: e('mozaik-havuz', 'Havuz kenarı', 'Bahçe mozaiği', 'Havuz kenarına uygulanmış el yapımı mozaik'),
};

export const seoPages: SeoPage[] = [
  // ───────────────────────────── SERAMİK ─────────────────────────────
  {
    slug: 'seramik-pano', group: 'seramik', nav: 'Seramik pano', kind: 'Service',
    gallery: 'Seramik pano örnekleri',
    title: 'Seramik Pano — El Yapımı Seramik Duvar Panosu | Aybars Yücel',
    description: 'Mutfak, kafe, otel ve bahçeniz için tasarlanıp elde boyanan, fırınlanan seramik duvar panoları. Ölçüye göre üretim, yerleşim planıyla teslim.',
    kicker: 'Özel üretim · Seramik',
    h1: 'Seramik pano: mekânınıza özel, elde boyanmış duvar panoları',
    lead: 'Tezgâh arasından kafe duvarına, pencere kenarından bahçe çeşmesine kadar; duvarınızın ölçüsüne göre karo karo tasarlayıp elde boyadığım, fırında pişirdiğim seramik panolar üretiyorum.',
    summary: 'Seramik pano, birden fazla elde boyanmış karonun bir araya gelerek tek bir resim ya da desen oluşturduğu duvar uygulamasıdır. Aybars Yücel panoları duvarın ölçüsüne göre tasarlıyor, sır altı boyalarla boyayıp yaklaşık 1000 °C’de fırınlıyor ve numaralı karolar ile yerleşim planıyla teslim ediyor. Üretim genellikle 2–4 hafta sürüyor; Türkiye’nin her yerine gönderim yapılıyor.',
    images: [G.ege, G.nostalji, G.gelibolu, G.kahve, G.gunes, G.pencere],
    sections: [
      { h: 'Seramik duvar panosu nedir?', p: [
        'Seramik pano, birden fazla karonun yan yana gelerek tek bir resim ya da desen oluşturduğu duvar uygulamasıdır. Her karo kendi başına bir parça, hepsi birlikte tek bir eser gibi okunur.',
        'Hazır dekoratif seramik ürünlerden farkı, tasarımın tamamen sizin mekânınıza göre yapılmasıdır: ölçüsü duvarınıza, renkleri mutfağınıza ya da kafenizin kimliğine, deseni de sizin hikâyenize göre belirlenir.',
      ] },
      { h: 'Nerelerde kullanılıyor?', p: ['Seramik panolar suya, ısıya ve temizliğe dayanıklı olduğu için en çok şu alanlarda tercih ediliyor:'], list: [
        'Mutfakta tezgâh arası ve ocak arkası',
        'Banyo ve lavabo çevresi',
        'Kafe ve restoranlarda bar önü, tezgâh ve tabela duvarı',
        'Otel lobisi, oda girişleri ve havuz çevresi',
        'Pencere denizliği, merdiven rıhtı ve kapı çevresi',
        'Bahçe duvarı, çeşme ve oturma alanları',
      ] },
      { h: 'Nasıl üretiyorum?', p: [
        'Önce duvarın fotoğrafını ve ölçüsünü alıyorum. Buna göre panonun kaç karodan oluşacağını ve yerleşimini çıkarıp size renkli bir tasarım öneriyorum.',
        'Onaydan sonra karoları tek tek sır altı boyalarla elde boyuyorum. Çok ince çizgi, logo ya da yazı gereken yerlerde seramik dekal baskıdan yararlanıyorum. Boyanan karoların üzerine şeffaf sır sürülüyor ve karolar yaklaşık 1000 °C’de fırınlanıyor. Bu sırada boya sırla kaynaştığı için desen yüzeyin parçası hâline geliyor; silinmiyor, solmuyor.',
        'Fırından çıkan karoları numaralandırıp bir yerleşim planıyla teslim ediyorum. Böylece montajı yapan usta panoyu doğru sırayla kolayca yerleştirebiliyor.',
      ] },
      { h: 'Ölçü ve karo boyutları', p: [
        'Panolarda genellikle 10×10, 15×15 ve 20×20 cm karolar kullanıyorum. Küçük karolar daha ince detay, büyük karolar daha sade ve geniş yüzeyler için uygun. Pano tek bir şerit kadar küçük de olabilir, bir duvarın tamamını da kaplayabilir.',
      ] },
      { h: 'Dayanıklılık ve bakım', p: [
        'Bir seramik sanatçısı olarak en çok önem verdiğim şey, panonun yıllarca ilk günkü gibi kalması. Sır altı boyalar camsı bir tabakanın altında kaldığı için mutfak yağına, buhara ve deterjana dayanıklıdır. Günlük temizlik için nemli bez ve sıradan bir temizleyici yeterlidir; aşındırıcı ovma tellerinden kaçınmanız yeterli.',
        'Dış mekânda, özellikle kışın donan bölgelerde, su emmesi düşük karo gövdesi, donmaya dayanıklı yapıştırıcı ve derz kullanılması gerekiyor. Panonun nereye uygulanacağını baştan bildiğimde malzemeyi buna göre seçiyorum.',
      ] },
      { h: 'Ne kadar sürer?', p: [
        'Tasarım onayından sonra üretim, panonun büyüklüğüne ve detayına göre genellikle 2–4 hafta sürer. Boyama, kuruma ve fırınlama aşamaları aceleye gelmediği için kesin tarihi işe başlamadan önce birlikte belirliyoruz.',
      ] },
    ],
    faq: [
      { q: 'Seramik pano dış mekâna dayanıklı mı?', a: 'Evet, doğru malzemeyle. Dış mekân ve don riski olan yerler için su emmesi düşük karo gövdesi, donmaya dayanıklı yapıştırıcı ve derz kullanıyorum. Sır altı boyalar güneşte solmaz.' },
      { q: 'Kendi tasarımımı ya da logomu kullanabilir miyim?', a: 'Elbette. Çiziminizi, logonuzu ya da bir fotoğrafı seramiğe uygun hâle getirip öneri olarak sunuyorum. Logolar ve ince yazılar için dekal baskıdan da yararlanabiliyorum.' },
      { q: 'Montajı kim yapıyor?', a: 'Karolar numaralı ve yerleşim planıyla teslim edildiği için montaj, karo döşeyen herhangi bir usta tarafından normal karo gibi yapılabilir. Büyük panolarda uygulamayı ustanızla birlikte planlıyoruz.' },
      { q: 'Türkiye’nin her yerine gönderim yapıyor musunuz?', a: 'Evet. Karolar fırından sonra kırılmaya karşı tek tek paketlenip gönderilebiliyor; büyük işlerde teslimatı birlikte planlıyoruz.' },
      { q: 'Ölçüyü nasıl vereceğim?', a: 'Duvarın önden bir fotoğrafı ile genişlik ve yükseklik ölçüsü yeterli. Priz, musluk ya da dolap gibi engelleri fotoğrafta görmem, karo yerleşimini doğru planlamamı sağlıyor.' },
    ],
    cta: { h: 'Duvarınız için bir seramik pano düşünelim', p: 'Duvarın fotoğrafını ve yaklaşık ölçüsünü gönderin, size mekânınıza özel bir tasarım önerisi hazırlayayım.' },
  },
  {
    slug: 'el-yapimi-seramik', group: 'seramik', nav: 'El yapımı seramik karo', kind: 'Service',
    gallery: 'El yapımı seramik karo örnekleri',
    title: 'El Yapımı Seramik Karo ve Seramik Tablo | Aybars Yücel',
    description: 'Elde boyanmış, sır altı tekniğiyle fırınlanan el yapımı seramik karolar, çini desenli karolar ve seramik tablolar. Tek karodan setlere, sipariş üzerine üretim.',
    kicker: 'Özel üretim · Seramik',
    h1: 'El yapımı seramik karo ve seramik tablolar',
    lead: 'Her biri elde boyanan, tek tek fırınlanan karolar; çini desenlerinden modern motiflere, tek bir hediye karodan bütün bir mutfağı saran setlere kadar sipariş üzerine üretiyorum.',
    summary: 'El yapımı seramik karo, fabrikada basılmak yerine tek tek elde boyanan ve fırınlanan karodur. Aybars Yücel 10, 15 ve 20 cm’lik karoları sır altı boyayla boyuyor; desen sırın altında kaldığı için silinmiyor ve solmuyor. Tek karodan büyük setlere kadar her sipariş, mekâna özel tasarlanıyor.',
    images: [G.karo1, G.karo2, G.firin1, G.masa, G.cay, G.lavabo],
    sections: [
      { h: 'El yapımı seramiği farklı kılan ne?', p: [
        'Fabrikada basılan karolarda her parça birbirinin aynısıdır. Elde boyanan karolarda ise fırça izi, renk geçişi ve çizgideki küçük farklar her karoyu tek yapar. Yan yana geldiklerinde bu farklar yüzeye canlı, sıcak bir doku kazandırır.',
        'Ayrıca tasarım tamamen size göre yapılır: renk paletini mekânınızdan, motifleri sizin hikâyenizden alıyorum.',
      ] },
      { h: 'Neler üretiyorum?', p: [], list: [
        'Desenli karo setleri: tezgâh arası, ocak arkası, lavabo çevresi',
        'Çini desenli karolar ve bordür şeritleri',
        'Seramik tablolar: duvara asılan, çerçeveli ya da çerçevesiz tek parça ya da karo dizisi eserler',
        'Karo kaplı mobilya yüzeyleri: kafe masası, sehpa, tezgâh',
        'Kapı yanı karoları, ev adı ve numara karoları',
        'Hediye karolar ve sınırlı sayıda seri işler',
      ] },
      { h: 'Çini seramik ve çini karolar', p: [
        'Çini seramik ve çini desenli seramik sevenler için lale, karanfil, rumi ve geometrik desenleri günümüz renkleriyle yeniden yorumluyorum. Lacivert-beyaz klasik bir palet de olabilir, mekânınızın tonlarına uyan çağdaş bir renk seçimi de.',
      ] },
      { h: 'Malzeme ve teknik', p: [
        'Karolar sır altı tekniğiyle üretiliyor: bisküvi karonun üzerine seramik boyalarla elde çizip boyuyorum, ardından şeffaf sır sürüp yaklaşık 1000 °C’de fırınlıyorum. Fırında boya ile sır kaynaşıyor ve desen camsı bir yüzeyin altında kalıyor.',
        'Bu sayede karolar suya, ısıya, mutfak yağına ve deterjana dayanıklı oluyor; renkler yıllar içinde solmuyor. Seramik tablolarda duvara asmak için arka yüzeye uygun askı aparatı ekliyorum.',
      ] },
      { h: 'Sipariş süreci', p: [], list: [
        'Kullanılacak yeri, ölçüyü ve aklınızdaki fikri yazıyorsunuz.',
        'Renk paleti ve desen için size öneriler hazırlıyorum.',
        'Onaydan sonra boyama ve fırınlama başlıyor; genellikle 2–4 hafta.',
        'Karolar numaralı, özenle paketlenmiş hâlde size ulaşıyor.',
      ] },
    ],
    faq: [
      { q: 'El yapımı seramik karolar mutfakta kullanılabilir mi?', a: 'Evet. Sır altı boyalar camsı sırın altında kaldığı için buhara, yağa ve deterjana dayanıklıdır; nemli bezle kolayca temizlenir.' },
      { q: 'Az sayıda karo sipariş edebilir miyim?', a: 'Evet. Tek bir hediye karo, birkaç parçalık bir şerit ya da bütün bir duvar; hepsini sipariş üzerine üretiyorum.' },
      { q: 'Seramik tablo ile seramik pano arasındaki fark ne?', a: 'Seramik pano duvara kalıcı olarak döşenir; seramik tablo ise duvara asılır ve istediğiniz zaman yerini değiştirebilirsiniz.' },
      { q: 'Karoların hepsi birebir aynı mı oluyor?', a: 'Hayır, ve bu el yapımının güzelliği. Desen ve renkler aynı kalır ama fırça izi ve ton geçişlerindeki küçük farklar her karoyu tek yapar.' },
    ],
    cta: { h: 'Size özel karolar tasarlayalım', p: 'Nerede kullanacağınızı ve aklınızdaki fikri yazın; renk ve desen önerileriyle dönüş yapayım.' },
  },
  {
    slug: 'tezgah-arasi-seramik', group: 'seramik', nav: 'Tezgâh arası seramik', kind: 'Service',
    gallery: 'Tezgâh arası seramik örnekleri',
    title: 'Tezgâh Arası Seramik: El Yapımı Mutfak Karosu | Aybars Yücel',
    description: 'Mutfağınızın tezgâh arası ve ocak arkası için elde boyanmış, fırınlanmış seramik karolar. Ölçüye göre tasarım, numaralı karo ve yerleşim planı.',
    kicker: 'Özel üretim · Mutfak seramiği',
    h1: 'Tezgâh arası seramik: mutfağınıza özel, elde boyanmış karolar',
    lead: 'Mutfakta en çok baktığınız duvar tezgâh arası. Bu duvarı hazır seramik modelleri arasından seçmek yerine ölçüsüne, renklerinize ve mutfağınızın karakterine göre karo karo tasarlayıp elde boyuyorum.',
    summary: 'El yapımı tezgâh arası seramik, mutfağın tezgâh ile üst dolap arasındaki duvarı için ölçüye göre tasarlanıp elde boyanan karolardır. Sır altı boyayla boyanıp fırınlandığı için yağa, buhara ve ocak arkasındaki ısıya dayanıklıdır. Aybars Yücel tasarımı mutfağın fotoğrafına göre hazırlıyor; üretim genellikle 2–4 hafta sürüyor.',
    images: [
      as(G.ege, 'Ege mutfağında tezgâh arasına uygulanmış mavi beyaz el yapımı seramik karolar'),
      as(G.kahve, 'Kahve köşesinde tezgâh arasına uygulanmış elde boyanmış seramik karolar'),
      as(G.cay, 'Çay köşesinde tezgâh arasına uygulanmış desenli mutfak seramiği'),
      as(G.gunes, 'Güneşli bir mutfakta lavabo arkasına uygulanmış el yapımı mutfak karoları'),
      as(G.nostalji, 'Nostaljik mutfakta ocak arkasına uygulanmış seramik pano'),
      as(G.lavabo, 'Ege evinde taş lavabo çevresine uygulanmış elde boyanmış seramik karolar'),
    ],
    sections: [
      { h: 'Tezgâh arasına neden el yapımı seramik?', p: [
        'Mutfak seramik modelleri arasında seçim yaparken çoğu zaman aynı desenlerin tekrar ettiğini görürsünüz. El yapımı seramikte ise desen, renk ve ölçü tamamen sizin mutfağınıza göre belirlenir. Ortaya çıkan duvar başka hiçbir mutfakta yoktur.',
        'Elde boyanan karolarda fırça izi, renk tonundaki küçük farklar ve sırın ışıkta değişen parlaklığı duvara sıcaklık verir. Tezgâh arası küçük bir alan olduğu için de mutfağın tamamını değiştirmeden ona karakter kazandırmanın en etkili yolu.',
      ] },
      { h: 'Mutfak seramik modelleri: hangi desen, hangi mutfağa?', p: ['Şimdiye kadar en çok yaptığım tezgâh arası seramik tarzları:'], list: [
        'Ege ve Akdeniz: beyaz zemin üzerine mavi, lacivert ve turkuaz desenler',
        'Çini desenli: lale, karanfil ve rumi motifli karolar',
        'Nostaljik: eski mutfakları hatırlatan sıcak renkler ve küçük çiçek desenleri',
        'Sade ve modern: tek renk sırlı karolar arasında birkaç desenli vurgu karo',
        'Resimli pano: ocak arkasında tek bir resim oluşturan karolar (meyve, balık, manzara, kahve fincanı…)',
        'Yazılı karolar: kafe ve restoran mutfaklarında logo, isim ya da menü yazısı',
      ] },
      { h: 'Tamamı desenli mi, birkaç vurgu karo mu?', p: [
        'Tezgâh arasının tamamını desenli karoyla kaplamak en güçlü etkiyi verir. Daha sade bir mutfak istiyorsanız düz karolar arasına aralıklarla desenli karolar yerleştirebilir ya da yalnızca ocak arkasına bir pano yapabiliriz. Bu seçim hem görünümü hem de üretim süresini belirliyor; fotoğrafınızı gördükten sonra size iki üç farklı yerleşim öneriyorum.',
      ] },
      { h: 'Ölçü ve yerleşim', p: [
        'Tezgâh arası, yani tezgâh ile üst dolap arasındaki duvar, çoğu mutfakta 50–65 cm yüksekliğindedir. Karoları genellikle 10×10, 15×15 ve 20×20 cm ölçüsünde üretiyorum. Küçük karo daha ince desene, büyük karo daha sade ve geniş görünüme uygun.',
        'Priz, anahtar, musluk ve davlumbaz gibi engelleri baştan plana katıyorum; böylece desenli karolar kesilmeden, doğru yerlere denk gelecek şekilde yerleşiyor. Fırından çıkan karoları numaralandırıp bir yerleşim planıyla teslim ediyorum ve kırılma ihtimaline karşı birkaç yedek karo ekliyorum.',
      ] },
      { h: 'Mutfakta dayanıklılık: yağ, buhar ve ısı', p: [
        'Karoları sır altı boyalarla boyuyorum, üzerine şeffaf sır sürüp yaklaşık 1000 °C’de fırınlıyorum. Boya camsı sırın altında kaldığı için yağa, buhara, deterjana ve ocak arkasındaki ısıya dayanıklı; silinmiyor, solmuyor.',
        'Derz için kolay temizlenen ve leke tutmayan epoksi ya da yüksek kaliteli çimento esaslı derz öneriyorum. Günlük temizlik için nemli bez ve sıradan bir temizleyici yeterli; aşındırıcı ovma tellerinden kaçınmanız yeterli.',
      ] },
      { h: 'Banyo ve diğer duvarlar', p: [
        'Aynı karoları banyoda lavabo arkasına, duş duvarına ya da pencere denizliğine de uyguluyorum. Duvar seramiği olarak kullanılan el yapımı karolar ıslak alanlara da uygun; yalnızca yere döşenecek yüzeylerde farklı bir karo gövdesi gerekiyor.',
      ] },
      { h: 'Nasıl ilerliyoruz?', p: [
        'Tezgâh arasının önden bir fotoğrafını ve genişlik ile yükseklik ölçüsünü gönderiyorsunuz. Mutfağınızın renklerine göre bir tasarım ve yerleşim öneriyorum. Onaydan sonra karoları boyayıp fırınlıyorum; üretim, alanın büyüklüğüne ve desenin detayına göre genellikle 2–4 hafta sürüyor. Karolar numaralı ve paketli olarak Türkiye’nin her yerine gönderilebiliyor; montajı karo döşeyen herhangi bir usta yapabiliyor.',
      ] },
    ],
    faq: [
      { q: 'Tezgâh arası için kaç karo gerekir?', a: 'Ölçüye göre hesaplıyorum. Örneğin 3 metre genişliğinde ve 60 cm yüksekliğinde bir tezgâh arası, 15×15 cm karoyla yaklaşık 80 karo eder. Kesimler ve olası kırılmalar için birkaç yedek karo ekliyorum.' },
      { q: 'Ocak arkasına uygun mu?', a: 'Evet. Fırınlanmış sırlı seramik ocak arkasındaki ısıya ve yağ sıçramasına dayanıklıdır. Desen sırın altında kaldığı için temizlikle silinmez.' },
      { q: 'Mevcut seramiğin üzerine uygulanabilir mi?', a: 'Eski karolar sağlam, düz ve duvara iyi yapışmış durumdaysa, uygun yapıştırıcıyla üzerine uygulanabilir. Bu kararı yüzeyi gören ustanızın vermesi en doğrusu; ben karoların kalınlığını bildiriyorum.' },
      { q: 'Sadece birkaç desenli karo sipariş edebilir miyim?', a: 'Evet. Düz karolar arasına yerleştirmek için yalnızca vurgu karoları da üretiyorum. Düz karoların rengine uyması için mümkünse bir örnek ya da fotoğraf istiyorum.' },
      { q: 'Hazır mutfak seramik modelleri satıyor musunuz?', a: 'Hayır, katalogdan satış yapmıyorum. Her tezgâh arası seramiği sipariş üzerine, o mutfak için tasarlayıp üretiyorum.' },
    ],
    cta: { h: 'Tezgâh aranızı birlikte tasarlayalım', p: 'Mutfağınızın fotoğrafını ve tezgâh arası ölçüsünü gönderin, size özel bir desen ve yerleşim önerisi hazırlayayım.' },
  },
  {
    slug: 'seramik-sanati', group: 'seramik', nav: 'Seramik sanatı', kind: 'Article',
    title: 'Seramik Sanatı: Teknikler, Heykel ve Karo | Aybars Yücel',
    description: 'Seramik sanatı nedir, nasıl yapılır? Sır altı boya, dekal, heykel ve karo çalışmaları; seramik atölyeleri ve sanatçı pratiği üzerine.',
    kicker: 'Seramik sanatı',
    h1: 'Seramik sanatı: topraktan esere',
    lead: 'Duvarlarda başlayan resim pratiğimi yıllardır kile, sıra ve fırına taşıyorum. Bu sayfada seramik sanatının temel tekniklerini, kendi çalışmalarımı ve düzenlediğim atölyeleri anlatıyorum.',
    summary: 'Seramik sanatı, kilin şekillendirilip boyandıktan sonra yüksek ısıda pişirilerek kalıcı esere dönüştürülmesidir. Başlıca teknikler arasında sır altı boyama, dekal baskı, heykel ve karo çalışmaları bulunur. Aybars Yücel duvar resmi pratiğini seramik karo, pano ve heykele taşıyan bir muralist ve seramik sanatçısıdır.',
    images: [G.hic, G.firin2, G.karo1, G.atolye, G.masa, G.boyama],
    sections: [
      { h: 'Seramik sanatı nedir?', p: [
        'Seramik sanatı, kilin şekillendirilip yüksek ısıda pişirilmesiyle üretilen eserlerin genel adıdır. Kullanım eşyasından mimari yüzeylere, tek parça heykelden duvarları saran panolara kadar çok geniş bir alanı kapsar.',
        'Anadolu’da bu geleneğin çok derin bir geçmişi var: Selçuklu ve Osmanlı dönemlerinin çinileri bugün hâlâ camilerin, sarayların ve çeşmelerin duvarlarında duruyor. Çağdaş seramik sanatı bu mirası koruyarak yeni biçimler, renkler ve hikâyelerle devam ediyor.',
      ] },
      { h: 'Temel teknikler', p: [], list: [
        'Şekillendirme: elle (kalıp, plaka, sucuk tekniği) ya da çarkta biçim verme',
        'Bisküvi pişirimi: şekillenen kilin ilk kez fırınlanıp sağlamlaşması',
        'Sır altı boyama: bisküvi yüzeye boya ile çizim, üzerine şeffaf sır',
        'Sır üstü ve dekal: pişmiş sırın üzerine ince detay, yazı ya da baskı uygulanıp yeniden fırınlanması',
        'Sırlı pişirim: sırın camlaştığı ikinci fırınlama, genellikle 1000 °C ve üzeri',
      ] },
      { h: 'Benim seramik pratiğim', p: [
        'Muralist ve seramik sanatçısı olarak iki alanı birbirinden ayırmıyorum. Seramikte en çok karo ve yüzey üzerine çalışıyorum. Duvar resimlerindeki çizgi ve renk anlayışımı karolara taşıyor; mutfaklar, kafeler ve bahçeler için mekâna özel panolar üretiyorum.',
        'Sergilerimde ise seramiği daha kişisel bir dille kullanıyorum. “Ne Kaldı?” sergisinde karolar, bir mekândan geriye kalan izlerin taşıyıcısı oldu. Bunun yanında sipariş üzerine seramik heykel ve objeler de üretiyorum; her biri tek ve elde şekillendirilmiş.',
      ] },
      { h: 'Seramik heykel', p: [
        'Seramik heykelde kil, elde ya da plaka tekniğiyle şekillendiriliyor, yavaşça kurutuluyor ve fırınlanıyor. Boyut ve biçim, fırının iç ölçüsüne ve kilin kuruma davranışına göre planlanıyor; büyük işler parçalar hâlinde üretilip birleştiriliyor. Mekâna özel heykel ya da obje fikriniz varsa birlikte tasarlayabiliriz.',
      ] },
      { h: 'Seramik atölyeleri', p: [
        'Herkese açık atölyelerin yanında okullar, kurumlar, festivaller ve gruplar için de seramik ve karo boyama atölyeleri düzenliyorum. Katılımcılar kendi karolarını tasarlayıp boyuyor; karolar fırınlandıktan sonra kendilerine teslim ediliyor ya da hep birlikte ortak bir panoya dönüşüyor.',
        'Atölyeler çocuklara da yetişkinlere de uygun. Süre, katılımcı sayısı ve içerik, düzenleyen kurumla birlikte belirleniyor.',
      ] },
    ],
    faq: [
      { q: 'Seramik atölyesine kimler katılabilir?', a: 'Atölyelerim çocuklara, gençlere ve yetişkinlere uygun. Daha önce seramikle uğraşmış olmanız gerekmiyor; temel teknikleri atölyede birlikte öğreniyoruz.' },
      { q: 'Kurumumuz için atölye düzenleyebilir misiniz?', a: 'Evet. Okul, şirket, belediye ya da festival için atölye içeriğini, süresini ve katılımcı sayısını birlikte belirliyoruz.' },
      { q: 'Seramik heykel siparişi veriyor musunuz?', a: 'Evet, sipariş üzerine seramik heykel ve obje üretiyorum. Boyut, kullanım yeri ve fikrinizi paylaşırsanız size bir öneri hazırlayayım.' },
      { q: 'Çini ile seramik arasındaki fark ne?', a: 'Çini, seramiğin bir türüdür: özellikle Anadolu’da gelişmiş, sırlı ve desenli duvar ve kullanım seramiklerine verilen addır. Her çini bir seramiktir ama her seramik çini değildir.' },
    ],
    sources: [{ label: 'Seramik — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Seramik' }, { label: 'Çini — Vikipedi', href: 'https://tr.wikipedia.org/wiki/%C3%87ini' }, { label: 'Underglaze — Wikipedia', href: 'https://en.wikipedia.org/wiki/Underglaze' }],
    cta: { h: 'Seramik işlerimi yakından görün', p: 'Karo, pano ve seramik çalışmalarımın hepsi Özel üretimler sayfasında. Atölye ya da heykel için de bana yazabilirsiniz.' },
  },

  // ───────────────────────────── MOZAİK ─────────────────────────────
  {
    slug: 'mozaik-pano', group: 'mozaik', nav: 'Mozaik pano ve duvar mozaiği', kind: 'Service',
    gallery: 'Mozaik pano örnekleri',
    title: 'Mozaik Pano ve Duvar Mozaiği Yaptırma | Aybars Yücel',
    description: 'Kafe, otel, bahçe ve eviniz için mekâna özel mozaik pano, duvar mozaiği ve mozaik kaplama. Seramik parçalardan elde dizilen, iç ve dış mekâna uygun.',
    kicker: 'Özel üretim · Mozaik',
    h1: 'Mozaik pano ve duvar mozaiği',
    lead: 'Kafe tabelasından bahçe fırınına, kapı numarasından havuz kenarına; seramik parçaları tek tek keserek ve dizerek mekânınıza özel mozaik panolar ve duvar mozaikleri hazırlıyorum.',
    summary: 'Mozaik pano, küçük seramik, cam ya da taş parçaların tek tek dizilmesiyle oluşturulan duvar uygulamasıdır. Aybars Yücel mozaik panoları ağırlıklı olarak kendi kesip dizdiği sırlı seramik parçalarla, iç ve dış mekâna uygun malzemelerle yapıyor. Küçük işler 1–2 hafta, mozaik panolar ve duvar mozaikleri büyüklüğe göre 3–6 hafta sürüyor.',
    images: [G.coffee, G.sutun, G.pizza, G.havuz, G.no49, G.no113],
    sections: [
      { h: 'Mozaik pano nedir?', p: [
        'Mozaik, küçük renkli parçaların yan yana getirilerek bir resim ya da desen oluşturduğu çok eski bir yüzey sanatıdır. Mozaik pano, bu tekniğin duvara ya da taşıyıcı bir levhaya uygulanmış, kendi başına bir eser gibi duran hâlidir.',
        'Boyayla yapılan bir resimden farklı olarak mozaik, ışığı her parçada ayrı ayrı yakalar; yaklaştıkça doku, uzaklaştıkça bütün resim görünür.',
      ] },
      { h: 'Nerelerde kullanılıyor?', p: ['Mozaik duvar uygulamaları ve mozaik duvar kaplama en çok şu alanlarda tercih ediliyor:'], list: [
        'Kafe ve restoran tabelaları, bar önü ve tezgâh yüzleri',
        'Kapı numaraları, ev ve mekân adları',
        'Bahçe duvarları, çeşmeler, pizza ve ekmek fırınları',
        'Havuz mozaiği, duş ve ıslak alanlar',
        'Mutfakta tezgâh arası mozaik',
        'Sütun, merdiven ve giriş kaplamaları',
        'Otel ve ofis lobileri için büyük duvar mozaikleri',
      ] },
      { h: 'Nasıl üretiyorum?', p: [
        'Önce mekânı ve ölçüyü öğrenip bir tasarım hazırlıyorum. Onaydan sonra seramik parçaları mozaik pensesiyle tek tek kesip renk renk ayırıyorum.',
        'Küçük ve taşınabilir panolarda parçaları atölyede, nemden etkilenmeyen bir taşıyıcı levha üzerine diziyorum. Duvara doğrudan uygulanacak büyük mozaiklerde parçalar file üzerinde bölümler hâlinde hazırlanıp yerinde birleştiriliyor. Son aşamada derz dolgusu yapılıyor ve yüzey temizlenip parlatılıyor.',
      ] },
      { h: 'Seramik mozaik', p: [
        'Mozaiklerimin çoğu seramik mozaik: sırlı seramik parçaları kendim kesip diziyorum. Mozaik seramik, cama göre daha sıcak ve mat-parlak dengeli bir yüzey veriyor; renk seçeneği geniş, kırılmaya ve dona karşı dayanıklı. Hazır mozaik seramik fileleri yerine parçaları tek tek seçmek, desenin ve renk geçişlerinin tamamen size özel olmasını sağlıyor.',
      ] },
      { h: 'Malzeme seçimi', p: [
        'Ağırlıklı olarak seramik parçalarla çalışıyorum; sırlı yüzeyleri renkli, dayanıklı ve kolay temizlenir. Tasarım gerektirdiğinde cam ve doğal taş parçalar da kullanılabiliyor. Yapıştırıcı ve derz, mozaiğin iç mekânda mı dış mekânda mı, ıslak alanda mı olacağına göre seçiliyor.',
      ] },
      { h: 'Dış mekân ve ıslak alanlar', p: [
        'Bahçe, havuz ve duş gibi alanlarda donmaya ve suya dayanıklı yapıştırıcı ile derz kullanılıyor; sürekli suyla temas eden yüzeylerde epoksi esaslı derz tercih ediliyor. Doğru malzemeyle mozaik yıllarca güneşe, yağmura ve dona dayanır.',
      ] },
      { h: 'Ne kadar sürer?', p: [
        'Kapı numarası gibi küçük işler genellikle 1–2 hafta, mozaik panolar ve duvar mozaikleri ise büyüklüğe ve detaya göre 3–6 hafta sürüyor. Kesin süreyi tasarım netleşince işe başlamadan önce bildiriyorum.',
      ] },
    ],
    faq: [
      { q: 'Mozaik pano dış mekânda kullanılabilir mi?', a: 'Evet. Dış mekân için donmaya dayanıklı yapıştırıcı ve derz kullanıyorum; sırlı seramik parçalar güneşte solmaz ve yağmurdan etkilenmez.' },
      { q: 'Havuz ya da banyoda mozaik olur mu?', a: 'Olur. Sürekli su gören yüzeylerde epoksi esaslı derz ve suya dayanıklı yapıştırıcı kullanılıyor.' },
      { q: 'Mozaik panoyu kendim asabilir miyim?', a: 'Taşıyıcı levha üzerine hazırlanan küçük ve orta boy panolar, arka yüzündeki askı aparatıyla duvara asılabilir. Büyük duvar mozaikleri ise yerinde uygulanır.' },
      { q: 'Logomuzu mozaik yapabilir misiniz?', a: 'Evet. Kafe ve mekân tabelaları en sevdiğim işlerden; logonuzu ya da yazınızı mozaiğe uygun hâle getirip öneri olarak sunuyorum.' },
    ],
    cta: { h: 'Mekânınız için bir mozaik tasarlayalım', p: 'Nereye ve hangi ölçüde düşündüğünüzü yazın, size özel bir mozaik tasarımıyla dönüş yapayım.' },
  },
  {
    slug: 'mozaik-tablo', group: 'mozaik', nav: 'El yapımı mozaik tablo', kind: 'Service',
    gallery: 'Mozaik tablo örnekleri',
    title: 'El Yapımı Mozaik Tablo — Taş, Cam, Seramik | Aybars Yücel',
    description: 'Kişiye özel, elde kesilip dizilen mozaik tablolar. Seramik, cam ve doğal taş parçalardan; hediye, ev ve mekân için sipariş üzerine üretim.',
    kicker: 'Özel üretim · Mozaik',
    h1: 'El yapımı mozaik tablo',
    lead: 'Hazır setlerle değil, parçaları tek tek keserek ve dizerek; size, evinize ya da mekânınıza özel mozaik tablolar üretiyorum.',
    summary: 'Mozaik tablo, seramik, cam ya da doğal taş parçaların bir taşıyıcı levha üzerine dizilmesiyle yapılan, duvara asılabilen eserdir. Aybars Yücel kişiye özel mozaik tabloları sipariş üzerine, elde kesip dizerek üretiyor. Küçük tablolar genellikle 1–2 hafta, büyük ve ayrıntılı tablolar 3–4 hafta sürüyor.',
    images: [
      as(G.no49, 'Kişiye özel el yapımı mozaik tablo: çiçekli kapı numarası 49'),
      as(G.coffee, 'Kafe için seramik parçalardan el yapımı mozaik tablo'),
      as(G.no113, 'El yapımı mozaik tablo örneği: çiçekli 113 numara'),
      as(G.sutun, 'Seramik mozaikle kaplanmış çiçek desenli sütun detayı'),
    ],
    sections: [
      { h: 'El yapımı mozaik tabloyu farklı kılan ne?', p: [
        'Mozaik tablo denince çoğu zaman akla elmas ya da boncuk yapıştırmalı hobi setleri geliyor. O setlerde desen önceden basılmış bir kâğıda plastik parçalar yapıştırılıyor.',
        'El yapımı mozaik tabloda ise tasarım size özel çiziliyor; seramik, cam ya da doğal taş parçalar tek tek kesilip elde diziliyor ve derzle sabitleniyor. Sonuç, yıllarca dayanan, gerçek malzemeden, tek bir eser.',
      ] },
      { h: 'Hangi konularda çalışıyorum?', p: [], list: [
        'Kişiye özel tablolar: isim, tarih, ev ya da aile simgeleri',
        'Kapı yanı tabloları ve ev numaraları',
        'Kafe, restoran ve dükkân tabelaları',
        'Çiçek, deniz, kuş ve doğa motifleri',
        'Soyut ve geometrik kompozisyonlar',
        'Hediye tabloları: yeni ev, düğün, açılış',
      ] },
      { h: 'Mozaik taş tablo mu, cam mozaik tablo mu?', p: [
        'Seramik parçalar canlı renkleri ve kolay bakımıyla her yere uyar; en sık çalıştığım malzeme. Cam mozaik tablo ışıkla parlar, iç mekânda derinlik katar. Mozaik taş tablo ise daha sakin, toprak tonlarında ve antik mozaiklere yakın bir görünüm verir; doğal taş mozaik tablolar özellikle antik desenler ve sade kompozisyonlar için uygun. Tasarıma göre bu malzemeleri birlikte de kullanabiliyorum.',
      ] },
      { h: 'Mozaik tablo nasıl yapılır?', p: ['Kendi mozaik tablonuzu yapmak istiyorsanız ya da sürecin nasıl ilerlediğini merak ediyorsanız, temel adımlar şunlar:'], list: [
        'Tasarım: tablonun ölçüsünde, sade çizgilerle bir desen çizin. Büyük renk alanları başlangıç için en kolayı.',
        'Taşıyıcı: nemden etkilenmeyen bir levha seçin ve deseni üzerine aktarın.',
        'Kesim: seramik, cam ya da taş parçaları mozaik pensesiyle istediğiniz boyda kesin.',
        'Dizim: önce figürün kenarlarını, sonra iç alanları, en son arka planı dizin; parçalar arasında 1–3 mm boşluk bırakın.',
        'Derz: yapıştırıcı kuruduktan sonra aralara derz sürüp fazlasını nemli süngerle silin.',
        'Temizlik: derz kuruyunca yüzeyi kuru bezle parlatın.',
      ] },
      { h: 'Taşıyıcı ve asma', p: [
        'Tablolar nemden etkilenmeyen, hafif ama sağlam bir taşıyıcı levha üzerine yapılıyor; arka yüzüne duvara asmak için askı aparatı ekleniyor. İsterseniz çerçeveli, isterseniz kenarları da mozaikle kaplanmış çerçevesiz olarak hazırlıyorum.',
      ] },
      { h: 'Ne kadar sürer?', p: [
        'Boyuta ve detaya göre küçük tablolar genellikle 1–2 hafta, büyük ve ayrıntılı tablolar 3–4 hafta sürüyor.',
      ] },
    ],
    faq: [
      { q: 'Kişiye özel mozaik tablo yaptırabilir miyim?', a: 'Evet, tüm tablolarım sipariş üzerine ve kişiye özel. Bir isim, bir fotoğraf ya da sadece bir his; fikrinizi tasarıma dönüştürüp öneri olarak sunuyorum.' },
      { q: 'Mozaik tablo dış mekâna asılabilir mi?', a: 'Seramik ve taş parçalarla, dış mekâna uygun yapıştırıcı, derz ve taşıyıcıyla hazırlanırsa evet. Tablonun nerede duracağını baştan bilmem yeterli.' },
      { q: 'Elmas mozaik tablo setlerinden farkı ne?', a: 'Hobi setlerinde plastik boncuklar basılı bir şablona yapıştırılır. El yapımı mozaikte ise gerçek seramik, cam ya da taş parçalar tek tek kesilip dizilir ve derzle sabitlenir.' },
      { q: 'Hediye olarak gönderebilir misiniz?', a: 'Evet. Tablolar kırılmaya karşı özenle paketlenip Türkiye’nin her yerine gönderilebiliyor.' },
    ],
    cta: { h: 'Size özel bir mozaik tablo yapalım', p: 'Fikrinizi, ölçüyü ve tablonun nerede duracağını yazın; tasarım önerisiyle dönüş yapayım.' },
  },
  {
    slug: 'mozaik-sanati', group: 'mozaik', nav: 'Mozaik sanatı nedir?', kind: 'Article',
    title: 'Mozaik Sanatı Nedir? Tarihi ve Teknikleri | Aybars Yücel',
    description: 'Mozaik sanatı nedir, nasıl yapılır? Mezopotamya’dan Zeugma’ya mozaiğin tarihi, doğrudan ve dolaylı teknikler, malzemeler ve çağdaş mozaik.',
    kicker: 'Mozaik sanatı',
    h1: 'Mozaik sanatı nedir? Tarihi, teknikleri ve bugünü',
    lead: 'Binlerce yıldır yapılan, küçük parçalardan büyük resimler kuran bir sanat: mozaik. Bu sayfada mozaiğin tarihini, nasıl yapıldığını ve bugün nasıl kullanıldığını anlatıyorum.',
    summary: 'Mozaik sanatı, küçük taş, cam ya da seramik parçalarının (tessera) bir yüzeye dizilerek resim ya da desen oluşturulmasıdır. İlk örnekleri Mezopotamya’da görülen mozaik, Antik Yunan ve Roma döneminde gelişti; Türkiye’de Zeugma ve Hatay mozaikleri dünyanın en önemli koleksiyonları arasındadır. Doğru malzemeyle yapılan bir mozaik yüzyıllarca dayanabilir.',
    images: [
      as(G.sutun, 'Çağdaş mozaik sanatı örneği: çiçek desenli seramik mozaik sütun'),
      as(G.coffee, 'Mozaik sanatıyla yazı: seramik parçalardan COFFEE panosu'),
      as(G.havuz, 'Dış mekânda mozaik sanatı: havuz kenarı kaplaması'),
      as(G.pizza, 'Kavisli yüzeye mozaik uygulaması: bahçe pizza fırını'),
    ],
    sections: [
      { h: 'Mozaik nedir?', p: [
        'Mozaik; taş, cam, seramik gibi malzemelerden kesilen küçük parçaların (bunlara “tessera” deniyor) bir yüzeye yan yana dizilerek resim ya da desen oluşturduğu sanattır. Parçalar bir yapıştırıcıyla sabitlenir, aralarındaki boşluklar derzle doldurulur.',
      ] },
      { h: 'Kısa bir tarih', p: [
        'Bilinen en eski mozaik örnekleri Mezopotamya’da, MÖ 3. binyılda tapınak sütunlarına çakılan renkli kil konilerdir. Antik Yunan’da çakıl taşlarından yapılan zemin mozaikleri, Roma döneminde kesme taş parçalarla son derece ayrıntılı resimlere dönüştü.',
        'Anadolu bu mirasın en zengin topraklarından biri: Gaziantep’teki Zeugma ve Hatay’daki Antakya mozaikleri dünyanın en önemli koleksiyonları arasında. Bizans döneminde ise altın yaldızlı cam parçalarla duvar ve kubbeler kaplandı; İstanbul’daki Ayasofya ve Kariye bu dönemin en bilinen örnekleri.',
        '20. yüzyılda Antoni Gaudí’nin Barselona’daki kırık seramik kaplamaları mozaiği mimarinin ve gündelik hayatın içine yeniden taşıdı. Bugün mozaik; kafe tabelalarından bahçe duvarlarına, kamusal sanattan kişisel tablolara kadar çok geniş bir alanda yaşıyor.',
      ] },
      { h: 'Mozaik nasıl yapılır?', p: ['Temel olarak üç yöntem var:'], list: [
        'Doğrudan yöntem: parçalar uygulanacak yüzeye tek tek yapıştırılır. Küçük panolar, tablolar ve kavisli yüzeyler için uygundur.',
        'Dolaylı (ters) yöntem: parçalar ters çevrilerek bir kâğıda dizilir, sonra yüzeye bütün hâlinde aktarılır. Düz ve pürüzsüz bir yüzey verir, büyük duvarlarda kullanılır.',
        'File yöntemi: parçalar bir file üzerine bölüm bölüm dizilir ve yerinde birleştirilir. Büyük duvar mozaiklerini atölyede hazırlamayı sağlar.',
      ] },
      { h: 'Malzemeler', p: [], list: [
        'Seramik: renk seçeneği geniş, kesmesi kolay, bakımı zahmetsiz',
        'Cam ve smalt: ışığı yansıtır, parlak ve derin renkler verir',
        'Doğal taş ve mermer: toprak tonları, antik mozaiklerin dokusu',
        'Kırık seramik (trencadís): Gaudí’nin kullandığı, kavisli yüzeylere uygun serbest teknik',
        'Yapıştırıcı ve derz: iç ya da dış mekâna ve suyla temasa göre seçilir',
      ] },
      { h: 'Mozaik malzemeleri karşılaştırması', p: ['Mozaikte en çok kullanılan malzemelerin farkları:'], table: { head: ['Malzeme', 'Görünüm', 'Dayanıklılık', 'En uygun kullanım'], rows: [
        ['Sırlı seramik', 'Sıcak tonlar, mat ya da parlak', 'Yüksek; dona dayanıklı gövdeyle dış mekâna uygun', 'Pano, tabela, bahçe, mutfak'],
        ['Cam', 'Parlak, ışığı geçiren canlı renkler', 'Yüksek; darbeye karşı dikkat ister', 'Tablo, iç mekân, havuz'],
        ['Smalti (mozaik camı)', 'Opak, yoğun renk, hafif pürüzlü', 'Çok yüksek', 'Sanat eseri, duvar ve tavan mozaiği'],
        ['Doğal taş / mermer', 'Toprak tonları, antik görünüm', 'Çok yüksek', 'Zemin, antik desenler, dış mekân'],
        ['Kırık seramik (trencadís)', 'Serbest, rengârenk parçalar', 'Yüksek', 'Kavisli yüzeyler, bahçe, saksı, sütun'],
      ] } },
      { h: 'Görmeniz gereken ünlü mozaikler', p: ['Mozaiği en iyi anlamanın yolu, ustalık örneklerini yakından görmek. Türkiye ve dünyadan birkaç durak:'], list: [
        'Çingene Kızı, Zeugma Mozaik Müzesi (Gaziantep): Zeugma antik kentinden çıkarılan, bakışlarıyla ünlü kadın portresi. Çok küçük taş parçalarla elde edilen yüz ifadesi, mozaikte ulaşılabilecek ayrıntının en iyi örneklerinden.',
        'Hatay Arkeoloji Müzesi: Antakya ve çevresinden çıkarılan Roma dönemi zemin mozaikleriyle dünyanın en kapsamlı mozaik koleksiyonlarından birine ev sahipliği yapıyor.',
        'Ayasofya ve Kariye (İstanbul): Bizans döneminin altın zeminli cam mozaikleri; ışığın yüzeyde nasıl titreştiğini görmek için en iyi yerler.',
        'Ravenna (İtalya): San Vitale Bazilikası ve Galla Placidia Türbesi’nin mozaikleri UNESCO Dünya Mirası listesinde.',
        'İskender Mozaiği (Napoli Ulusal Arkeoloji Müzesi): Pompeii’deki Faun Evi’nden çıkarılan, Büyük İskender’in savaşını anlatan dev zemin mozaiği.',
        'Park Güell (Barselona): Antoni Gaudí’nin kırık seramiklerle kapladığı kıvrımlı bank ve heykeller; çağdaş mozaiğin en tanınan örneği.',
      ] },
      { h: 'Mozaik terimleri sözlüğü', p: ['Mozaikle ilgilenmeye başlayınca karşınıza çıkacak temel kavramlar:'], list: [
        'Tessera (çoğulu tesserae): mozaiği oluşturan her bir küçük parça.',
        'Andamento: parçaların diziliş yönü ve akışı; mozaiğe hareket ve ritim veren şey.',
        'Opus tessellatum: yaklaşık aynı büyüklükteki kare parçalarla yapılan, düzenli sıralı dizim.',
        'Opus vermiculatum: çok küçük parçalarla, figürün çevresini kıvrımlı çizgilerle takip eden ince dizim; portrelerde kullanılır.',
        'Opus sectile: parçaların desene göre büyük ve özel biçimlerde kesildiği teknik.',
        'Smalt (smalti): mozaik için özel üretilen, opak ve yoğun renkli cam.',
        'Trencadís: kırık seramik ve cam parçalarla yapılan serbest mozaik; Katalan modernizmiyle özdeşleşmiştir.',
        'Derz: parçaların arasını dolduran, mozaiği bir arada tutan ve son görünümünü belirleyen dolgu.',
      ] },
      { h: 'Bugün mozaik nerelerde kullanılıyor?', p: [
        'Mozaik artık yalnızca müzelerde değil, gündelik hayatın içinde. Kafe ve dükkân tabelaları, kapı numaraları, mutfak ve banyo yüzeyleri, bahçe duvarları, havuz kenarları, merdiven rıhtları ve kamusal alanlardaki büyük panolar, mozaiğin en sık görüldüğü yerler.',
        'Mozaiği çekici kılan, dayanıklılığı ile kişiselliğini bir arada sunması: doğru malzemeyle yapılmış bir mozaik yüzyıllarca dayanabiliyor ve her biri elde dizildiği için tamamen size özgü oluyor.',
      ] },
      { h: 'Mozaiğin bakımı', p: [
        'Sırlı seramik ve cam mozaikler nemli bir bez ve sıradan bir temizleyiciyle kolayca temizlenir. Asitli ve aşındırıcı temizleyiciler derze zarar verebileceği için kaçınılmalıdır. Dış mekân mozaiklerinde derzde zamanla çatlak görülürse, suyun içeri girip donmasını önlemek için o bölgenin yeniden derzlenmesi yeterli.',
      ] },
      { h: 'Çağdaş mozaik: Barselona’dan Ankara’ya', p: [
        'Mozaik 20. yüzyılda modern sanatın da diline girdi. Antoni Gaudí ve Josep Maria Jujol, Barselona’da kırık seramik parçalarla yaptıkları trencadís tekniğini mimarinin parçası hâline getirdi. Meksikalı mimar ve ressam Juan O’Gorman, Mexico City’deki UNAM Merkez Kütüphanesi’nin dört cephesini renkli taşlardan dev bir mozaikle kapladı. Niki de Saint Phalle ise İtalya’daki Tarot Bahçesi’nde dev heykellerini ayna, cam ve seramik mozaikle örttü.',
        'Türkiye’de Bedri Rahmi Eyüboğlu, 1958 Brüksel Dünya Fuarı’ndaki Türkiye pavyonu için yaptığı büyük mozaik panoyla modern Türk mozaiğinin simgelerinden biri oldu. 1950’ler ve 60’larda pek çok kamu binası, sinema ve apartman girişi sanatçıların tasarladığı mozaik panolarla süslendi; bu panoların bir kısmı bugün hâlâ yerinde duruyor.',
        'Bugünün mozaik sanatçıları geleneksel teknikleri yeni malzemelerle birleştiriyor: kırık tabaklar, ayna, metal ve hatta geri dönüştürülmüş parçalarla yapılan mozaikler, çağdaş sanat sergilerinde ve kamusal alanlarda sık görülüyor.',
      ] },
      { h: 'Mozaik tasarımında renk ve ritim', p: [
        'Mozaikte resmi boyayla değil parçalarla kurduğunuz için renk düşüncesi değişiyor. Uzaktan bakıldığında yan yana duran iki renk göz tarafından karışıp üçüncü bir ton gibi algılanıyor; bu yüzden mozaikte renk geçişlerini çoğu zaman birkaç rengi birbirinin içine serpiştirerek kuruyorum.',
        'Parçaların diziliş yönü, yani andamento, figürün hareketini anlatır: bir yüzün kıvrımını ya da bir dalganın akışını parçaları o yöne doğru dizerek gösterirsiniz. Arka planı ise genellikle daha sakin, düz sıralarla dolduruyorum ki figür öne çıksın.',
        'Derz rengi de son görünümü belirleyen önemli bir karar. Açık renk derz parçaları birbirinden ayırıp deseni parçalı gösterirken, koyu ya da orta tonlu derz renkleri birleştirip daha bütünlüklü bir görüntü verir. Ben çoğu zaman mozaikte en çok kullanılan renge yakın, ondan biraz daha koyu bir derz seçiyorum.',
      ] },
      { h: 'Mozaik atölyeleri', p: [
        'Herkese açık mozaik atölyelerinin yanında okullar, kurumlar ve gruplar için de mozaik atölyeleri düzenliyorum. Katılımcılar parça kesmeyi, dizmeyi ve derz yapmayı öğrenip kendi küçük mozaiklerini ya da hep birlikte ortak bir pano üretiyor. Mozaik; sabır, renk ve birlikte üretme üzerine çok keyifli bir atölye konusu.',
      ] },
    ],
    faq: [
      { q: 'Mozaik sanatı ilk nerede ortaya çıktı?', a: 'Bilinen en eski örnekler MÖ 3. binyılda Mezopotamya’da görülüyor. Teknik, Antik Yunan ve Roma’da gelişip Bizans döneminde duvar ve kubbe mozaikleriyle zirveye ulaştı.' },
      { q: 'Türkiye’de en ünlü mozaikler nerede?', a: 'Gaziantep Zeugma Mozaik Müzesi ve Hatay Arkeoloji Müzesi dünyanın en önemli mozaik koleksiyonlarına ev sahipliği yapıyor. İstanbul’da Ayasofya ve Kariye’nin Bizans mozaikleri de çok bilinir.' },
      { q: 'Zeugma’daki Çingene Kızı mozaiği nerede?', a: 'Gaziantep’teki Zeugma Mozaik Müzesi’nde sergileniyor. Zeugma antik kentinden çıkarılan mozaik, müzenin en çok ziyaret edilen eseri.' },
      { q: 'Mozaik yapmak için hangi malzemeler gerekir?', a: 'Seramik, cam ya da taş parçalar; bunları kesmek için mozaik pensesi; bir taşıyıcı yüzey, yapıştırıcı ve derz. Dış mekân işlerinde donmaya ve suya dayanıklı yapıştırıcı ile derz seçilir.' },
      { q: 'Mozaik kaç yıl dayanır?', a: 'Doğru malzeme ve uygulamayla yüzyıllarca. Zeugma ve Hatay’daki mozaikler yaklaşık 2000 yıllık. Bugün dış mekânda sırlı seramik, cam ya da taş; donmaya dayanıklı yapıştırıcı ve derzle yapılan bir mozaik onlarca yıl ilk günkü gibi kalır.' },
      { q: 'Mozaik ile seramik kaplama arasındaki fark nedir?', a: 'Seramik kaplamada aynı ölçüdeki karolar düzenli sıralar hâlinde döşenir. Mozaikte ise küçük parçalar tek tek dizilerek bir resim ya da desen oluşturulur; her parça tasarımın bir parçasıdır.' },
      { q: 'Mozaik atölyesi düzenliyor musunuz?', a: 'Evet. Okul, kurum ve gruplar için mozaik atölyeleri yapıyorum; içerik ve süreyi düzenleyenle birlikte belirliyoruz.' },
    ],
    sources: [{ label: 'Mozaik — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Mozaik' }, { label: 'Zeugma Mozaik Müzesi — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Zeugma_Mozaik_M%C3%BCzesi' }, { label: 'Hatay Arkeoloji Müzesi — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Hatay_Arkeoloji_M%C3%BCzesi' }, { label: 'Bedri Rahmi Eyüboğlu — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Bedri_Rahmi_Ey%C3%BCbo%C4%9Flu' }, { label: 'Trencadís — Wikipedia', href: 'https://en.wikipedia.org/wiki/Trencad%C3%ADs' }, { label: 'Central Library (UNAM) — Wikipedia', href: 'https://en.wikipedia.org/wiki/Central_Library_(UNAM)' }, { label: 'Tarot Garden — Wikipedia', href: 'https://en.wikipedia.org/wiki/Tarot_Garden' }],
    cta: { h: 'Kendi mozaiğinizi birlikte tasarlayalım', p: 'Mozaik pano, tablo ya da atölye için yazın; mekânınıza ve fikrinize göre bir öneri hazırlayayım.' },
  },
  {
    slug: 'mozaik-tablo-fiyatlari', group: 'mozaik', nav: 'Mozaik tablo fiyatları', kind: 'Article',
    title: 'Mozaik Tablo Fiyatları Neye Göre Değişir? | Aybars Yücel',
    description: 'Mozaik tablo ve mozaik pano fiyatını belirleyen etkenler: boyut, malzeme, detay, iç ya da dış mekân, montaj. Net fiyat için neleri paylaşmalısınız?',
    kicker: 'Mozaik · Fiyat',
    h1: 'Mozaik tablo fiyatları neye göre değişir?',
    lead: 'El yapımı bir mozaiğin fiyatı tek bir rakamla söylenemiyor; çünkü her tablo farklı bir boyutta, malzemede ve ayrıntıda üretiliyor. Fiyatı belirleyen etkenleri tek tek anlatıyorum.',
    summary: 'Mozaik tablo fiyatı sabit değildir; tablonun boyutu, kullanılan malzeme (seramik, cam, doğal taş), desenin detayı, iç ya da dış mekâna uygunluk ve montaj ihtiyacına göre belirlenir. Net fiyat için istenen ölçü, bir fikir ya da örnek görsel ve tablonun asılacağı yer bilgisi yeterlidir.',
    images: [
      as(G.coffee, 'Orta boy mozaik pano örneği: kafe yazısı'),
      as(G.no113, 'Küçük boy mozaik iş örneği: kapı numarası'),
      as(G.pizza, 'Büyük ve kavisli yüzeyde mozaik uygulaması: pizza fırını'),
    ],
    sections: [
      { h: 'Fiyatı belirleyen etkenler', p: [], list: [
        'Boyut: mozaiğin alanı büyüdükçe parça sayısı ve işçilik doğrudan artar.',
        'Parça büyüklüğü ve detay: küçük parçalarla yapılan ince detaylı bir portre, büyük parçalı sade bir desene göre çok daha fazla kesim ve dizim ister.',
        'Malzeme: seramik, cam ve doğal taşın hem malzeme maliyeti hem de kesim zorluğu farklıdır.',
        'İç ya da dış mekân: dış mekân ve ıslak alanlar dona ve suya dayanıklı yapıştırıcı, derz ve taşıyıcı gerektirir.',
        'Taşıyıcı ve çerçeve: asılabilir tablo, çerçeveli tablo ya da doğrudan duvara uygulama farklı hazırlık ister.',
        'Montaj ve konum: yerinde uygulama gerekiyorsa şehir, ulaşım ve uygulama süresi hesaba katılır.',
        'Tasarım: kendi çiziminizi getirmeniz ile sıfırdan tasarım istemeniz arasındaki emek farkı.',
      ] },
      { h: 'Hobi setleri neden çok daha ucuz?', p: [
        'Elmas ya da boncuk mozaik setlerinde plastik parçalar, deseni önceden basılmış bir kâğıda yapıştırılır; malzeme ve emek el yapımı mozaikle karşılaştırılamayacak kadar azdır. El yapımı mozaikte ise her parça seramik, cam ya da taştan tek tek kesilir, elde dizilir ve derzle kalıcı hâle getirilir. Bu yüzden ikisi aynı ürün değil; fiyatları da kıyaslanamaz.',
      ] },
      { h: 'Size net fiyat verebilmem için', p: ['Şu bilgileri paylaşmanız yeterli:'], list: [
        'Yaklaşık ölçü (genişlik × yükseklik)',
        'Nerede duracağı: iç mekân, dış mekân, ıslak alan',
        'Asılabilir tablo mu, duvara uygulama mı',
        'Aklınızdaki konu ya da bir örnek görsel',
        'Varsa tarih: hediye ya da açılış gibi',
      ] },
      { h: 'Bütçeye göre tasarım', p: [
        'Bütçenizi baştan paylaşırsanız tasarımı ona göre kurabiliyorum: daha büyük parçalar, daha sade bir desen ya da daha küçük bir ölçüyle aynı fikri bütçenize uygun hâle getirmek mümkün.',
      ] },
    ],
    faq: [
      { q: 'Mozaik tablo fiyatı metrekareyle mi hesaplanıyor?', a: 'Alan önemli bir etken ama tek başına yeterli değil. Aynı ölçüdeki iki tablodan detaylı olanı ya da cam ve taş kullanılanı daha fazla emek ve malzeme ister.' },
      { q: 'Hazır mozaik tablo satıyor musunuz?', a: 'Hayır; tüm mozaik tablolarımı sipariş üzerine, size özel tasarlayıp üretiyorum. Ölçü, konum ve fikrinizi paylaşırsanız ücretsiz bir fiyat ve tasarım önerisiyle dönüyorum.' },
      { q: 'Kapı numarası gibi küçük işler de yapıyor musunuz?', a: 'Evet. Kapı numarası, ev adı ve küçük tablolar da sipariş üzerine hazırlıyorum.' },
    ],
    cta: { h: 'Mozaiğiniz için fiyat alın', p: 'Ölçüyü, nerede duracağını ve fikrinizi yazın; size net bir fiyat ve tasarım önerisi göndereyim.' },
  },

  // ───────────────────────────── DUVAR RESMİ ─────────────────────────────
  {
    slug: 'duvar-boyama-sanati', group: 'duvar', nav: 'Duvar boyama sanatı', kind: 'Service',
    gallery: 'Duvar resmi örnekleri',
    title: 'Duvar Boyama Sanatı ve Duvar Ressamı | Aybars Yücel',
    description: 'Duvar boyama sanatı nedir, bir duvar ressamı nasıl çalışır? Ev, kafe, okul ve cephe için el boyaması duvar resimleri; süreç, malzeme ve süre.',
    kicker: 'Grafiti · Duvar sanatı',
    h1: 'Duvar boyama sanatı: el boyaması duvar resimleri',
    lead: '2013’ten bu yana 6 ülkede 300’ü aşkın duvar boyadım. Evinizin salonundan bir binanın cephesine kadar, duvarınıza özel bir resim tasarlayıp elde uyguluyorum.',
    summary: 'Duvar boyama sanatı, bir duvarın akrilik ve sprey boyayla elde boyanarak mekâna özel bir resme dönüştürülmesidir. Duvar ressamı tasarımı duvarın ölçüsüne, ışığına ve mekânın kullanımına göre kurar. Aybars Yücel 2013’ten bu yana 6 ülkede 300’ü aşkın duvar resmi yapmış bir muralisttir.',
    images: [G.chi, G.fen, G.ankara, G.junk, G.ayvalik, G.greenpeace],
    sections: [
      { h: 'Duvar ressamlığı: bir duvarı esere dönüştürmek', p: [
        'Bir duvar resmi, mekânın karakterini tek başına değiştirir. Boş ve sıradan bir duvar; bir kafenin fotoğraf çekilen köşesine, bir okulun öğrencilerin sahiplendiği yüzüne, bir evin en sevilen duvarına dönüşür.',
        'Duvar kâğıdı ya da baskıdan farkı, tamamen o duvar için tasarlanıp elde boyanmasıdır: ölçüsü, rengi ve hikâyesi yalnızca size aittir. Duvar boyama sanatını sıradan boyacılıktan ayıran da bu: ortaya çıkan şey bir renk değil, bir eser.',
        'Bir duvar ressamı olarak her işe duvarı ve mekânı tanıyarak başlıyorum; ışık, mesafe ve mekânın kullanımı tasarımın kendisini belirliyor. Duvar ressamlığı bu yüzden hem resim hem mimari okuma işi: aynı duvar boyama resimleri iki farklı mekânda bambaşka durur.',
      ] },
      { h: 'Hangi mekânlar için çalışıyorum?', p: [], list: [
        'Ev: salon, çocuk odası, merdiven, bahçe duvarı',
        'Kafe, restoran ve bar',
        'Okul, kreş ve üniversite',
        'Otel, pansiyon ve tatil tesisi',
        'Ofis ve mağaza',
        'Bina cephesi, belediye ve kamusal alanlar',
      ] },
      { h: 'Nasıl ilerliyoruz?', p: [], list: [
        'Tanışma: duvarın fotoğrafını, ölçüsünü ve aklınızdaki fikri konuşuyoruz.',
        'Kapsam ve bütçe: duvarın durumunu değerlendirip işi netleştiriyoruz.',
        'Tasarım: duvara özel iki ya da üç tasarım hazırlıyorum, birini birlikte seçiyoruz.',
        'Uygulama ve teslim: belirlediğimiz takvimde yerinde boyuyor, bitince birlikte teslim alıyoruz.',
      ] },
      { h: 'Malzeme ve dayanıklılık', p: [
        'Çalışmalarımda Montana Cans sprey boyalarını, gerektiğinde fırça ve rulo ile birlikte kullanıyorum. Bu boyalar güneşe ve dış etkenlere dayanıklı; renklerini yıllarca korur. Dış cephelerde duvar yüzeyinin sağlam ve kuru olması, gerekirse astarlanması uzun ömür için önemli.',
      ] },
      { h: 'Ne kadar sürer?', p: [
        'Bir oda duvarı genellikle bir ya da iki günde biter; büyük cepheler ve detaylı tasarımlar birkaç hafta sürebilir. Hava koşulları dış mekân işlerinde takvimi etkiler. Kesin süreyi tasarım netleşince bildiriyorum.',
      ] },
    ],
    faq: [
      { q: 'Duvar resmi kaç yıl dayanır?', a: 'İç mekânda doğru bakımla çok uzun yıllar. Dış mekânda kaliteli sprey boyalarla ve sağlam bir yüzeyde renkler yıllarca canlı kalır; güneşi doğrudan alan cephelerde koruyucu vernik ömrü uzatır.' },
      { q: '3 boyutlu duvar resmi yapıyor musunuz?', a: 'Evet. Derinlik ve perspektif hissi veren, ışık-gölgeyle duvarın içine açılan tasarımlar yapıyorum.' },
      { q: 'Türkiye’nin her yerine geliyor musunuz?', a: 'Evet. Bugüne kadar Türkiye’nin pek çok şehrinde ve yurt dışında çalıştım; ulaşım ve konaklama işin kapsamına dahil ediliyor.' },
    ],
    cta: { h: 'Duvarınız için bir tasarım düşünelim', p: 'Bütün duvar çalışmalarımı görmek ve bana ulaşmak için Grafiti – Duvar sanatı sayfasına geçin.' },
  },
  {
    slug: 'grafiti', group: 'duvar', nav: 'Grafiti', kind: 'Service',
    gallery: 'Grafiti çalışmalarım: graffiti örnekleri',
    title: 'Grafiti (Graffiti) Yaptırma — Grafitici | Aybars Yücel',
    description: 'Mekânınıza, mağazanıza ya da evinize tasarımlı grafiti (graffiti). Sprey boyayla yazı ve karakter; grafitici arayanlar için süreç ve örnekler.',
    kicker: 'Grafiti · Duvar sanatı',
    h1: 'Grafiti (graffiti): sprey boyayla duvarınıza karakter katın',
    lead: 'Grafitici ya da grafiti sanatçısı arıyorsanız doğru yerdesiniz. Yazıdan karaktere, soyut renk alanlarından marka duvarlarına kadar mekânınıza özel grafiti tasarlayıp uyguluyorum.',
    summary: 'Grafiti (graffiti), sprey boyayla yapılan, yazı ve karakter odaklı bir duvar sanatıdır. Mekânlar için tasarımlı grafiti; kafe, mağaza, okul ya da ev duvarına marka kimliğine veya kişisel zevke göre hazırlanıp uygulanır. Aybars Yücel, grafiti ve mural çalışmalarını 2013’ten bu yana Türkiye’de ve yurt dışında yapıyor.',
    images: [G.benetton, G.karavan, as(G.junk, 'Junk Vegan kafede sprey boyayla yapılmış duvar resmi'), as(G.palet, 'Graffiti için hazırlanmış Montana sprey boya renk paleti'), as(G.maske, 'Grafitici maskeyle sprey boya uygularken'), G.kugulu],
    sections: [
      { h: 'Grafiti nedir?', p: [
        'Grafiti (İngilizce yazımıyla graffiti), duvar ve yüzeylere sprey boyayla yapılan yazı ve resim sanatıdır. 1970’lerde New York’ta metro vagonlarında doğan bu dil; harflerin bükülüp renklendiği yazı stilleri, karakterler ve cesur renk geçişleriyle bugün galerilerden markalara kadar her yerde.',
        'Grafitinin gücü enerjisinde: hızlı, canlı ve doğrudan. Doğru tasarlandığında bir mağazanın vitrin arkasına, bir kafenin barına ya da bir gencin odasına tam aradığı karakteri verir.',
      ] },
      { h: 'Grafiti mi, mural mı?', p: [
        'İkisi de duvara yapılan resim ama dilleri farklı. Grafiti daha çok yazı (lettering), karakter ve sprey boyanın kendine özgü dokusuyla öne çıkar. Mural ise genellikle daha büyük ölçekli, resimsel ve hikâye anlatan bir duvar resmidir. Ben ikisiyle de çalışıyorum; çoğu zaman bir tasarımda ikisini birleştiriyorum.',
      ] },
      { h: 'Nerelere grafiti yapıyorum?', p: [], list: [
        'Mağaza, showroom ve marka duvarları',
        'Kafe, bar ve restoran iç mekânları',
        'Spor salonu, gençlik merkezi ve etkinlik alanları',
        'Ev: genç odası, garaj, bahçe duvarı',
        'Araç ve obje boyama: karavan, kapı, panel',
        'Festival ve canlı boyama etkinlikleri',
      ] },
      { h: 'Graffiti yaptırırken: bir graffitici ile nasıl çalışılır?', p: [
        'Grafiti için izinli bir yüzey şart: kendi duvarınız, kiracıysanız mülk sahibinin onayı, bina cephesindeyse yönetimin izni. Tasarıma başlamadan önce duvarın fotoğrafını ve ölçüsünü, mekânın kullanımını ve sevdiğiniz renkleri konuşuyoruz.',
        'Bir graffitici olarak Montana Cans sprey boyalarla çalışıyorum; renk yelpazesi geniş, ışığa ve dış etkenlere dayanıklı. Tasarım onayından sonra uygulama, duvarın büyüklüğüne göre bir günden birkaç güne kadar sürüyor.',
      ] },
    ],
    faq: [
      { q: 'Eve grafiti yaptırmak mümkün mü?', a: 'Elbette. Genç odası, salon, merdiven ya da bahçe duvarı; iç mekânda da sprey boyayla çalışıyorum, uygulama sırasında alanı koruyup havalandırıyorum.' },
      { q: 'Logomuz ya da marka adımız grafiti olabilir mi?', a: 'Evet. Marka adını ya da logoyu grafiti yazı stiline uyarlayıp mağaza ve ofis duvarları için tasarlıyorum.' },
      { q: 'Graffiti ne kadar sürede biter?', a: 'Bir oda duvarı genellikle bir günde biter. Büyük ve detaylı duvarlar birkaç gün sürebilir.' },
      { q: 'Canlı boyama etkinliğine gelir misiniz?', a: 'Evet. Festival, açılış ve kurumsal etkinliklerde canlı grafiti boyuyorum.' },
    ],
    cta: { h: 'Grafiti için tasarım isteyin', p: 'Tüm duvar çalışmalarımı Grafiti – Duvar sanatı sayfasında görebilir, oradan bana kolayca ulaşabilirsiniz.' },
  },
  {
    slug: 'grafiti-yazisi', group: 'duvar', nav: 'Grafiti yazısı', kind: 'Article',
    gallery: 'Grafiti yazısı örnekleri',
    title: 'Grafiti Yazısı: Stiller, Harfler ve Örnekler | Aybars Yücel',
    description: 'Grafiti yazısı nedir, nasıl yazılır? Tag, bubble, blockbuster, wildstyle ve 3D harf stilleri; mekânınız için isim ve logo grafitisi yaptırma.',
    kicker: 'Grafiti',
    h1: 'Grafiti yazısı: stiller, harfler ve örnekler',
    lead: 'Grafitinin kalbinde yazı var: bir ismin harflerini alıp onlara kendine özgü bir biçim vermek. Bu sayfada grafiti yazısının temel stillerini, harflerin nasıl kurulduğunu ve mekânınız için nasıl bir grafiti yazısı yaptırabileceğinizi anlatıyorum.',
    summary: 'Grafiti yazısı, harflerin sprey boyayla bükülüp renklendirilerek bir resme dönüştürüldüğü yazı stilidir. Başlıca stiller tag, throw-up (bubble), blockbuster, wildstyle, 3D harfler ve script/kaligrafidir. Bir grafiti harfi iskelet, kalınlık, dolgu, dış hat, 3D gölge ve parlama katmanlarıyla kurulur.',
    images: [
      as(G.saraybosna, 'Saraybosna’da duvara 3D blok harflerle boyanmış BOSNA grafiti yazısı'),
      as(G.fen, 'İzmir Fen Lisesi duvarında İzmir grafiti yazısı ve şehir silüeti'),
      as(G.karavan, 'Sprey boyayla grafiti tarzında boyanmış karavan'),
      as(G.palet, 'Grafiti yazısı için hazırlanmış sprey boya renk paleti'),
      as(G.maske, 'Sprey boyayla grafiti çalışması sırasında maskeyle boyama'),
    ],
    sections: [
      { h: 'Grafiti yazısı nedir?', p: [
        'Graffiti kelimesi İtalyanca “kazımak” anlamındaki graffiare fiilinden geliyor. Bugün grafiti dendiğinde akla ilk gelen şey sprey boyayla yazılmış, harfleri bükülmüş, renklendirilmiş ve gölgelendirilmiş isimler. Grafiti yazısı, harfi bir iletişim aracı olmaktan çıkarıp bir resme dönüştürme sanatı.',
        'Çoğu grafitici işe kendi takma adını yazarak başlar ve yıllar boyunca aynı birkaç harfi yeniden yeniden çizer. Bu tekrar, her sanatçının kendine özgü bir harf karakteri geliştirmesini sağlar. Grafiti yazısında hep aynı denge aranır: harfler ne kadar özgürleşirse okunması o kadar zorlaşır; iyi bir yazı, stil ile okunabilirlik arasındaki o çizgide durur.',
      ] },
      { h: 'Grafiti yazı stilleri', p: ['Grafiti yazısı on yıllar içinde farklı stillere ayrıldı. En bilinenleri:'], list: [
        'Tag: sanatçının tek renkle, hızlıca attığı imzası. Bütün stillerin temeli.',
        'Throw-up (bubble): yuvarlak, şişkin, balon gibi harfler; genellikle iki renkle, dolgu ve dış hattan oluşur.',
        'Blockbuster: büyük, köşeli, kolay okunan blok harfler; uzun duvarları doldurmak için kullanılır.',
        'Wildstyle: birbirine geçen, oklar ve uzantılarla süslenmiş, çözmesi zor karmaşık harfler.',
        '3D harfler: harflere derinlik verilerek duvardan çıkıyormuş gibi görünen yazılar.',
        'Script ve kaligrafi: el yazısına ya da hat sanatına yakın, akışkan harfler (calligraffiti).',
        'Karakter ve yazı: harflerin yanına bir figür ya da karakter eklenen kompozisyonlar.',
      ] },
      { h: 'Bir grafiti harfi nasıl kurulur?', p: [
        'Her şey düz bir iskeletle başlar: harfleri önce sade, tek çizgi hâlinde yazarsınız. Sonra bu iskelete kalınlık verir, harflerin birbirine nasıl yaslanacağına karar verirsiniz. Ardından oklar, kıvrımlar ve uzantılar eklenir.',
        'Boyama aşaması da katman katman ilerler: önce dolgu (fill) rengi, ardından dolgunun içine geçişler ya da desenler, sonra harfleri çevreleyen dış hat (outline), en son da 3D gölge, parlama noktaları ve arka plan. Sprey boyada açıktan koyuya değil, çoğu zaman dolgudan dış hatta doğru çalışılır; dış hat, dolgudaki taşmaları temizleyip harfi keskinleştirir.',
      ] },
      { h: 'Grafiti yazısı nasıl yazılır? Yeni başlayanlar için', p: [
        'Grafitiye başlamanın en iyi yolu kâğıt. Grafiticilerin “blackbook” dediği bir eskiz defterinde kendi adınızın ya da sevdiğiniz bir kelimenin harflerini defalarca çizin. Önce harflerin birbiriyle uyumlu olmasına, aynı kalınlıkta ve aynı karakterde olmasına dikkat edin; süsleri sonra ekleyin.',
        'Duvara geçtiğinizde sprey kontrolü ayrı bir beceri. Kapak (cap) değiştirerek ince ya da kalın çizgi elde edebilir, kutuyu duvara yaklaştırıp uzaklaştırarak çizginin sertliğini ayarlayabilirsiniz. Pratik için izin alınmış duvarları, okul ya da belediye atölyelerini, büyük kartonları ve ahşap levhaları kullanın; sprey boyayla çalışırken maske takmayı unutmayın.',
      ] },
      { h: 'Renk ve okunabilirlik', p: [
        'Bir grafiti yazısının uzaktan okunmasını sağlayan şey kontrast. Dolgu ile dış hat arasında güçlü bir ton farkı olduğunda harfler en karmaşık stilde bile seçilebiliyor. Bir mekânın adını yazdığım işlerde bu yüzden sade bir harf iskeletini, canlı bir dolgu ve keskin bir dış hatla birleştiriyorum; böylece yazı hem grafiti karakterini taşıyor hem de yoldan geçen biri tarafından kolayca okunuyor.',
      ] },
      { h: 'Mekânınız için grafiti yazısı', p: [
        'Grafiti yazısı, bir mekânın adını akılda kalıcı hâle getirmenin en güçlü yollarından biri. Kafe, mağaza ve stüdyo isimleri, okul adları, şehir isimleri ya da bir çocuk odasında çocuğun adı… İzmir Fen Lisesi’nin duvarında şehrin adını, Saraybosna’da TRT belgeseli için boyadığım duvarda “BOSNA” harflerini 3D blok yazıyla kurdum.',
        'Logonuzu grafiti stiline uyarlamak da mümkün: markanızın renklerini ve harf karakterini koruyup ona sprey boyanın enerjisini katıyorum. Tasarımı her zaman önce dijital olarak hazırlayıp onayınıza sunuyorum.',
      ] },
    ],
    faq: [
      { q: 'Grafiti yazısıyla kendi adımı ya da işletmemin adını yazdırabilir miyim?', a: 'Elbette. İsminizi, mekânınızın havasına uygun bir grafiti stiliyle tasarlıyor, önce eskizini onayınıza sunuyorum. Duvar, kepenk, karavan ya da tuval üzerine uygulayabiliyorum.' },
      { q: 'Grafiti yazısı okunaklı olur mu?', a: 'Stile bağlı. Blockbuster ve bubble harfler kolay okunur; wildstyle ise bilerek karmaşıktır. Bir mekânın adını yazarken okunabilirliği her zaman ön planda tutuyorum.' },
      { q: 'Grafiti yazısı için hangi boya kullanılır?', a: 'Sprey boya. Duvarlarda ağırlıklı olarak Montana Cans spreyleriyle çalışıyorum; geniş yüzeylerde zemin için dış cephe akrilik boyası da kullanıyorum. İç mekânda çalışırken alanı havalandırıyorum.' },
      { q: 'Grafiti yazısı dışarıda ne kadar dayanır?', a: 'Kaliteli sprey boya ve UV korumalı vernikle yıllarca canlı kalır. Kalabalık yerlerde üzerine yazılan izlerin kolayca silinebilmesi için anti-grafiti kaplama da uygulanabilir.' },
    ],
    sources: [{ label: 'Grafiti — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Grafiti' }, { label: 'Wildstyle — Wikipedia', href: 'https://en.wikipedia.org/wiki/Wildstyle' }],
    cta: { h: 'Mekânınızın adını grafitiyle yazalım', p: 'Duvarın fotoğrafını ve yazılmasını istediğiniz kelimeyi gönderin, size grafiti yazısı için bir eskiz hazırlayayım.' },
  },
  {
    slug: '3-boyutlu-duvar-resmi', group: 'duvar', nav: '3 boyutlu duvar resmi', kind: 'Service',
    gallery: 'Derinlik ve hacim kullandığım duvar resimleri',
    title: '3 Boyutlu Duvar Resmi — 3D Duvar Boyama | Aybars Yücel',
    description: 'Derinlik ve yanılsama yaratan, elde boyanmış 3 boyutlu duvar resimleri: 3D harfler, perspektif ve trompe-l’œil. Ev, kafe, okul ve cephe için.',
    kicker: 'Duvar resmi · 3D',
    h1: '3 boyutlu duvar resmi: düz duvarda derinlik',
    lead: 'Üç boyutlu duvar resmi, düz bir yüzeyde derinlik, hacim ya da duvarın içine açılan bir mekân hissi yaratır. Bunu baskı ya da duvar kâğıdıyla değil, ışığı, gölgeyi ve perspektifi elle boyayarak yapıyorum.',
    summary: '3 boyutlu duvar resmi, düz bir duvarda ışık, gölge ve perspektifle derinlik ya da hacim hissi yaratan, elle boyanmış resimdir. Başlıca teknikler hacimli gölgelendirme, 3D harfler, perspektif yanılsama (trompe-l’œil) ve anamorfik resimdir. Baskılı 3D duvar kâğıdından farkı, duvarın gerçek ölçüsüne ve ışığına göre tasarlanmasıdır.',
    images: [
      as(G.saraybosna, 'Saraybosna’da 3D blok harflerle boyanmış duvar resmi'),
      m('libya-gaddour-medical-center', 'Gaddour Medical Center', 'Mural · Libya', 'Libya’da bir tıp merkezi duvarına hacimli gölgelendirmeyle boyanmış fil'),
      as(G.ankara, 'Ankara’da çok katlı bir bina cephesine yapılmış büyük ölçekli duvar resmi'),
      as(G.chi, 'Ayvalık Chi Otel’de ışık ve gölgeyle boyanmış kadın portresi duvar resmi'),
      as(G.greenpeace, 'Eskişehir’de bina cephesine yapılmış, başından ağaç yükselen kadın figürlü duvar resmi'),
      as(G.tanzanya, 'Tanzanya’da yüz portresi duvar resmi'),
    ],
    sections: [
      { h: '3 boyutlu duvar resmi nedir?', p: ['“3 boyutlu” ya da “3D” duvar resmi denince aslında birkaç farklı teknik kastediliyor:'], list: [
        'Hacimli gölgelendirme: figürlerin ışık ve gölgeyle boyanarak duvardan dışarı taşıyormuş gibi görünmesi',
        '3D harfler: yazıya derinlik verilerek harflerin blok gibi duvardan çıkması',
        'Perspektif yanılsama (trompe-l’œil): duvarda bir pencere, kemer, merdiven ya da manzaranın gerçekten açılıyormuş gibi görünmesi',
        'Anamorfik resim: yalnızca belirli bir noktadan bakıldığında doğru görünen, çarpıtılarak boyanmış resimler',
      ] },
      { h: '3D tekniklerini karşılaştırın', p: [], table: { head: ['Teknik', 'Ne yapar?', 'Her açıdan görünür mü?', 'En uygun yer'], rows: [
        ['Hacimli gölgelendirme', 'Figürü ışık ve gölgeyle duvardan dışarı taşırır', 'Evet', 'Portre, hayvan, karakter'],
        ['3D harfler', 'Yazıya blok gibi derinlik verir', 'Evet', 'Tabela, isim, grafiti yazısı'],
        ['Perspektif yanılsama', 'Duvarda pencere, kemer ya da mekân açar', 'En iyi belirli bir noktadan', 'Koridor, küçük oda, bahçe duvarı'],
        ['Anamorfik resim', 'Çarpıtılmış resim tek noktadan doğru görünür', 'Hayır, tek noktadan', 'Fotoğraf noktası, etkinlik alanı'],
      ] } },
      { h: '3D duvar kâğıdı mı, elle boyanmış duvar resmi mi?', p: [
        '“3 boyutlu duvar resimleri” diye arandığında karşınıza çıkanların çoğu baskılı duvar kâğıdı ve yapışkanlı kaplamalar. Bunlar hazır ölçülerde üretiliyor; ek yerleri görünüyor ve aynı görsel binlerce evde tekrar ediyor.',
        'Elle boyanan 3 boyutlu duvar resmi ise duvarınızın gerçek ölçüsüne, pencere, kapı ve prizlerin yerine, odanın ışığına göre tasarlanıyor. Gölgeler odadaki gerçek ışığın geldiği yöne göre boyandığı için yanılsama çok daha inandırıcı oluyor ve resim duvarın bir parçası gibi duruyor.',
      ] },
      { h: 'Yanılsama nasıl kuruluyor?', p: [
        'İşin sırrı bakış noktası. Önce duvara en çok nereden bakılacağını belirliyorum: odanın kapısı, kafenin oturma alanı ya da caddenin karşı kaldırımı. Perspektif çizgilerini ve ufuk hizasını bu noktaya göre kuruyorum.',
        'Ardından ışığın yönünü sabitliyorum. Mekânın gerçek ışığıyla uyumlu tek bir ışık kaynağı seçip bütün gölgeleri ona göre boyuyorum. Uzaktaki nesneleri daha soluk ve soğuk renklerle, yakındakileri daha canlı ve kontrastlı boyamak da derinlik hissini güçlendiriyor; ressamların atmosferik perspektif dediği teknik bu.',
        'Galerideki işlerimde bu etkiyi çoğunlukla hacimli gölgelendirme ve 3D harflerle kullandım. Tam bir yanılsama istediğinizde tasarımı baştan bakış noktasına göre kuruyor, size o noktadan görünecek hâlini önceden gösteriyorum.',
      ] },
      { h: 'Nerelerde etkili?', p: [], list: [
        'Dar koridorlar ve merdiven boşlukları: duvarın içine açılan bir derinlikle alan ferahlıyor',
        'Küçük odalar: duvarda açılan bir pencere ya da manzara odayı büyük gösteriyor',
        'Kafe ve restoranlar: misafirlerin fotoğraf çektirmek için sıraya girdiği bir köşe oluyor',
        'Okullar: koridor, merdiven ve bahçe duvarlarında öğrencilerin ilgisini çeken etkileşimli resimler',
        'Bahçe duvarları: bahçe duvarın ötesinde devam ediyormuş gibi görünüyor',
        'Bina cepheleri: büyük ölçekte hacim ve derinlik, şehirden uzaktan fark ediliyor',
      ] },
      { h: '3 boyutlu manzara resmi', p: [
        'En çok istenen 3D duvar resimlerinden biri, duvarda açılan bir pencere ya da kemerden görünen manzara: deniz, orman, dağ ya da bir şehir silüeti. Pencere çerçevesini, pervazı ve gölgelerini gerçekçi boyayıp manzarayı arkaya, daha soluk tonlarla yerleştirdiğimde duvar gerçekten dışarıya açılıyormuş gibi görünüyor. Çocuk odalarında bu manzaranın içine hayvanlar ya da masal karakterleri de eklenebiliyor.',
      ] },
      { h: 'Nasıl ilerliyoruz?', p: [
        'Duvarın önden fotoğrafını, ölçüsünü ve duvara en çok nereden bakıldığını gönderiyorsunuz. Ben bakış noktasını ve ışık yönünü hesaba katarak bir tasarım hazırlıyorum. Onaydan sonra duvarı hazırlayıp akrilik ve sprey boyayla uyguluyorum. İç mekânda bir duvar genellikle birkaç günde, büyük cepheler hava koşullarına bağlı olarak birkaç haftada tamamlanıyor.',
      ] },
    ],
    faq: [
      { q: '3 boyutlu etki her açıdan görünür mü?', a: 'Hacimli gölgelendirme ve 3D harfler her açıdan etkilidir. Perspektif yanılsama ve anamorfik resimler ise en güçlü etkiyi belirli bir noktadan verir; bu yüzden tasarımı duvara en çok bakılan noktaya göre kuruyorum.' },
      { q: 'Küçük bir odaya uygun mu?', a: 'Evet, hatta en çok küçük ve dar alanlarda işe yarıyor. Duvarda açılan bir derinlik odayı olduğundan büyük gösteriyor.' },
      { q: 'Çocuk odası için 3 boyutlu duvar resmi yapıyor musunuz?', a: 'Evet. Çocuk odalarında duvardan çıkan hayvanlar, açılan pencereler ya da masal manzaraları yapıyorum; iç mekânda kokusuz, su bazlı boyalar kullanıyorum.' },
      { q: 'Duvar kâğıdından daha mı uzun ömürlü?', a: 'Evet. Doğru hazırlanmış bir duvara yapılan resim kabarmaz, ek yerinden ayrılmaz; vernikle korunduğunda iç mekânda uzun yıllar ilk günkü gibi kalır.' },
    ],
    sources: [{ label: 'Trompe-l’œil — Wikipedia', href: 'https://en.wikipedia.org/wiki/Trompe-l%27%C5%93il' }, { label: 'Anamorphosis — Wikipedia', href: 'https://en.wikipedia.org/wiki/Anamorphosis' }],
    cta: { h: 'Duvarınızı derinleştirelim', p: 'Duvarın fotoğrafını ve ölçüsünü gönderin; size mekânınıza özel 3 boyutlu bir duvar resmi tasarımı önereyim.' },
  },
  {
    slug: 'mural-nedir', group: 'duvar', nav: 'Mural nedir?', kind: 'Article',
    title: 'Mural Nedir? Tarihi, Türleri, Yapımı | Aybars Yücel',
    description: 'Mural nedir, grafitiden farkı ne? Duvar resminin tarihi, mural türleri, nasıl yapıldığı ve bir muralist gözünden mural süreci.',
    kicker: 'Mural',
    h1: 'Mural nedir? Bir muralistin gözünden duvar resmi',
    lead: 'Yıllardır mural yapıyorum; en çok sorulan soru da bu: “Mural tam olarak ne?” Bu sayfada muralın ne olduğunu, nereden geldiğini ve nasıl yapıldığını anlatıyorum.',
    summary: 'Mural, bir duvara ya da tavana doğrudan yapılan, genellikle büyük ölçekli ve mekâna özel tasarlanan resimdir. Kelime Latince “duvar” anlamındaki murus’tan gelir. Grafitiden farkı planlı, izinli ve resimsel olmasıdır; modern muralizm 1920’lerde Meksika’da Rivera, Orozco ve Siqueiros’la doğdu.',
    images: [G.ankara, G.greenpeace, G.asti, G.saraybosna, G.tanzanya, G.vinc],
    sections: [
      { h: 'Mural nedir?', p: [
        'Mural, bir duvara ya da tavana doğrudan uygulanan büyük ölçekli resimdir. Kelime Latince “murus” yani “duvar” kelimesinden gelir. Bir tablodan farkı, mimarinin parçası olmasıdır: mural, bulunduğu mekânla, binayla ve çevresindeki insanlarla birlikte okunur.',
        'Muralı yapan sanatçıya muralist denir.',
      ] },
      { h: 'Kısa bir tarih', p: [
        'Duvara resim yapmak insanlık kadar eski: Lascaux ve Altamira mağaralarındaki resimler on binlerce yıllıktır. Antik Mısır mezarları, Pompeii evleri ve Rönesans kiliselerinin freskleri, duvar resminin yüzyıllar boyunca nasıl geliştiğini gösterir.',
        'Modern muralizmin dönüm noktası 1920’lerin Meksika’sıdır: Diego Rivera, José Clemente Orozco ve David Alfaro Siqueiros, kamusal binaların duvarlarını halkın hikâyesini anlatan dev resimlerle kapladı. 2000’lerden itibaren de şehirler, bina cephelerini büyük muralların sergilendiği açık hava galerilerine dönüştürmeye başladı.',
      ] },
      { h: 'Mural ile grafiti arasındaki fark', p: [
        'Grafiti, sprey boyayla yapılan yazı ve karakter odaklı bir dildir; çoğu zaman hızlı, doğaçlama ve imza niteliğindedir. Mural ise genellikle planlı, izinli, resimsel ve büyük ölçeklidir; bir hikâye anlatır ya da mekânın kimliğini yansıtır. Teknikleri birbirine karışabilir: pek çok muralist, ben de dahil, sprey boyayı ana araç olarak kullanır.',
      ] },
      { h: 'Mural, grafiti ve fresk: bir bakışta', p: [], table: { head: ['', 'Mural', 'Grafiti', 'Fresk'], rows: [
        ['Tanım', 'Duvara yapılan büyük ölçekli, planlı resim', 'Sprey boyayla yazı ve karakter odaklı sanat', 'Yaş kireç sıvaya yapılan geleneksel duvar resmi'],
        ['Malzeme', 'Akrilik, sprey, dış cephe boyası', 'Sprey boya', 'Su ile karıştırılmış pigment, yaş sıva'],
        ['Planlama', 'Tasarım önceden hazırlanır ve onaylanır', 'Çoğu zaman doğaçlama, bugün tasarımlı da yapılıyor', 'Her gün yalnızca kuruyacak kadar sıva boyanır'],
        ['Tarihî kök', 'Mağara resimleri, 1920’ler Meksika muralizmi', '1970’ler New York', 'Antik dönem, Pompeii, Rönesans'],
      ] } },
      { h: 'Mural türleri', p: [], list: [
        'Bina cephesi muralları: çok katlı binaların yan duvarlarına yapılan dev resimler',
        'Kamusal murallar: belediye, park, otogar ve meydanlar için',
        'Okul ve kurum muralları: öğrencilerle ya da kurumun hikâyesiyle tasarlanan duvarlar',
        'İç mekân muralları: kafe, otel, ofis ve evler için',
        'Fresk: yaş sıva üzerine yapılan geleneksel duvar resmi tekniği',
        '3 boyutlu (trompe-l’œil) murallar: duvarın içine açılıyormuş hissi veren perspektif resimler',
      ] },
      { h: 'Dünyadan ve Türkiye’den önemli murallar', p: ['Muralın gücünü anlamak için bakılabilecek bazı önemli örnekler:'], list: [
        'Sistine Şapeli tavanı (Vatikan): Michelangelo’nun 1508–1512 arasında yaptığı fresk; duvar ve tavan resminin belki de en bilinen örneği.',
        'Detroit Industry (ABD): Diego Rivera’nın Detroit Sanat Enstitüsü’ndeki, sanayi işçilerini anlatan dev duvar resimleri.',
        'Ulusal Saray (Mexico City): Rivera’nın Meksika tarihini anlatan, merdiven boşluğunu ve koridorları saran muralları.',
        'Hospicio Cabañas (Guadalajara): José Clemente Orozco’nun kubbe ve duvar resimleriyle UNESCO Dünya Mirası listesindeki yapı.',
        'Mural İstanbul Festivali (Kadıköy): 2012’de Yeldeğirmeni’nde başlayan festival, Türkiye’de bina cephesi muralının yaygınlaşmasında önemli rol oynadı.',
      ] },
      { h: 'Mural için duvar nasıl hazırlanır?', p: [
        'İyi bir mural, iyi hazırlanmış bir duvarla başlar. Önce yüzey kontrol ediliyor: dökülen sıva, nem, çatlak ve eski boya kalıntıları varsa onarılıyor. Yüzey temizlenip kuruduktan sonra boyanın tutunmasını ve renklerin canlı kalmasını sağlayan bir astar sürülüyor.',
        'Dış cephelerde duvarın nem alıp almadığına özellikle dikkat ediyorum: içeriden nem alan bir duvarda en iyi boya bile zamanla kabarır. Bu yüzden keşif sırasında duvarın durumunu mutlaka yerinde görmek istiyorum.',
      ] },
      { h: 'Bir mural tasarımı nasıl düşünülür?', p: [
        'Mural tasarlamak, bir tablo tasarlamaktan farklı. Duvar hangi mesafeden görülecek? Önünden yürüyerek mi, arabayla mı geçilecek? Güneş gün içinde nasıl düşüyor? Mekânı kimler kullanıyor? Bu sorular tasarımın ölçeğini, renklerini ve ayrıntı düzeyini belirliyor.',
        'Uzaktan görülecek bir cephede büyük ve net formlar, yakından bakılacak bir kafe duvarında ise ince ayrıntılar işe yarar. Her duvar için iki ya da üç farklı tasarım hazırlamamın nedeni de bu: aynı fikir farklı yorumlarla bambaşka sonuçlar veriyor.',
      ] },
      { h: 'Fresk sanatı ve mural', p: [
        'Fresk sanatı, boyanın yaş kireç sıvaya uygulandığı ve sıvayla birlikte kuruyarak duvarın parçası hâline geldiği en eski duvar resmi tekniklerinden biri. Pompeii’nin evleri, Rönesans kiliseleri ve Kapadokya’nın kaya kiliseleri fresk örnekleriyle dolu. Bugünkü murallar çoğunlukla kuru yüzeye sprey ve akrilik boyayla yapılıyor; ama duvarı bir mekânın kalıcı parçası olarak düşünme fikri freskten geliyor.',
      ] },
      { h: 'Mural sözlüğü', p: [], list: [
        'Muralist: büyük ölçekli duvar resmi yapan sanatçı.',
        'Fresk: yaş sıvaya boya uygulanarak yapılan geleneksel duvar resmi.',
        'Trompe-l’œil: göz yanılsaması; düz bir duvarda derinlik ya da gerçek bir nesne varmış hissi veren teknik.',
        'Grid (kareleme): tasarımı duvara orantılı aktarmak için yüzeyi karelere bölme yöntemi.',
        'Astar: boyanın yüzeye tutunmasını sağlayan ilk kat.',
        'Vernik: muralı güneş ışığına ve dış etkenlere karşı koruyan son kat.',
      ] },
      { h: 'Mural boyaları ve malzemeler', p: [
        'Dış mekân muralları için dış cephe tipi akrilik boyalar ve sprey boya kullanıyorum. Akrilik geniş yüzeyleri hızlı ve dayanıklı biçimde kapatıyor; sprey boya ise yumuşak geçişler, ince çizgiler ve canlı renkler için vazgeçilmez. Duvarlarda en çok Montana Cans spreyleriyle çalışıyorum; geniş renk skalası ve ışığa dayanıklı pigmentleri sayesinde renkler yıllarca canlı kalıyor.',
        'Boyadan önce yüzeye uygun bir astar, iş bittikten sonra da UV korumalı bir vernik uygulanıyor. Kafe, okul ve otel gibi kalabalık mekânlarda, duvara yazılan ve çizilen izlerin kolayca temizlenebilmesi için anti-grafiti kaplama da öneriyorum.',
      ] },
      { h: 'Bir mural ne kadar dayanır?', p: [
        'İyi hazırlanmış bir duvara kaliteli boyayla yapılmış bir mural, dış mekânda genellikle 10 yıl ve üzerinde canlılığını korur. Ömrü belirleyen üç şey var: duvarın nem durumu, güneş alma yönü ve kullanılan boya. Gün boyu güneş alan cephelerde renkler daha hızlı açılır; kırmızı ve mor gibi bazı pigmentler ışığa daha duyarlıdır.',
        'Duvarın içinden gelen nem boyanın kabarmasına yol açtığı için, nem sorunu olan yüzeylerde önce bu sorunun çözülmesi gerekiyor. İç mekân muralları ise doğrudan güneş ve yağmur almadığı için çok daha uzun yaşar. Yıllar içinde solan bölümleri aynı tasarıma sadık kalarak tazelemek de mümkün.',
      ] },
      { h: 'Mural ve şehir', p: [
        'Murallar bir şehrin kimliğine dönüşebiliyor. Bir bina cephesi insanların buluşma noktası, fotoğraf çektirdiği bir köşe ya da mahallenin tarifi hâline geliyor. Dünyanın pek çok şehrinde mural festivalleri boş ve yıpranmış cepheleri açık hava galerisine çeviriyor; Türkiye’de de İstanbul, Ankara, İzmir ve Eskişehir gibi şehirlerde belediyeler ve festivaller bu alanda önemli işler çıkardı.',
        'Benim için muralın en değerli yanı, sanata ulaşmak için müzeye gitmeyi gerektirmemesi. Bir okulun bahçe duvarı ya da bir otogarın uzun duvarı, her gün oradan geçen binlerce insanın gününe küçük bir renk katıyor.',
      ] },
      { h: 'Bir mural nasıl yapılır?', p: [
        'Önce duvar ve çevresi inceleniyor: ölçü, yüzeyin durumu, ışık, mekânın kullanımı. Ardından tasarım hazırlanıyor ve onaylanıyor. Uygulamada tasarım duvara ölçeklenerek aktarılıyor; büyük cephelerde vinç ya da iskele kullanılıyor. Ana renk alanları atılıyor, sonra katman katman detaylara iniliyor. Son olarak, gerekirse yüzey koruyucu verniğe alınıyor.',
        'Benim süreçte en sevdiğim an, ana hatların duvarda ilk kez göründüğü an: o noktada kâğıttaki tasarım gerçekten mekânın parçası olmaya başlıyor.',
      ] },
    ],
    faq: [
      { q: 'Mural kelimesi nereden geliyor?', a: 'Latince “murus” (duvar) kelimesinden. İngilizcede de “mural” duvar resmi anlamına gelir.' },
      { q: 'Muralist ne demek?', a: 'Mural, yani büyük ölçekli duvar resmi yapan sanatçıya muralist denir.' },
      { q: 'Mural ile fresk aynı şey mi?', a: 'Fresk, muralın bir tekniğidir: boya yaş sıvaya uygulanır ve sıvayla birlikte kurur. Her fresk bir muraldır ama bugünkü murallar çoğunlukla sprey ve akrilik boyayla, kuru yüzeye yapılır.' },
      { q: 'Mural ne kadar sürede yapılır?', a: 'Küçük bir iç mekân duvarı birkaç günde, çok katlı bir bina cephesi ise hava koşullarına bağlı olarak bir ila üç haftada tamamlanabiliyor. Tasarım aşaması buna ayrıca ekleniyor.' },
      { q: 'Bina cephesine mural için izin gerekir mi?', a: 'Apartmanlarda cephe ortak alan sayıldığı için kat maliklerinin onayı gerekir. Bazı belediyeler cephe uygulamaları için ayrıca izin ya da bildirim istiyor; işe başlamadan önce bağlı olduğunuz belediyeye danışmanızı öneriyorum.' },
      { q: 'Kendi mekânım için mural yaptırabilir miyim?', a: 'Evet. Ev, kafe, okul, otel ya da bina cephesi; mekânınıza özel bir mural tasarlayıp uyguluyorum.' },
    ],
    sources: [{ label: 'Duvar resmi — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Duvar_resmi' }, { label: 'Fresk — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Fresk' }, { label: 'Sistine Şapeli — Vikipedi', href: 'https://tr.wikipedia.org/wiki/Sistine_%C5%9Eapeli' }, { label: 'Mexican muralism — Wikipedia', href: 'https://en.wikipedia.org/wiki/Mexican_muralism' }, { label: 'Detroit Industry Murals — Wikipedia', href: 'https://en.wikipedia.org/wiki/Detroit_Industry_Murals' }],
    cta: { h: 'Kendi muralınızı birlikte tasarlayalım', p: 'Bugüne kadar yaptığım murallara göz atın ve duvarınız için bana ulaşın.' },
  },
  {
    slug: 'duvar-resmi-fiyatlari', group: 'duvar', nav: 'Duvar resmi fiyatları', kind: 'Article',
    title: 'Duvar Resmi Fiyatları ve m² Fiyatı | Aybars Yücel',
    description: 'Duvar resmi ve graffiti fiyatlarını belirleyen etkenler: m², tasarım detayı, yüzey, yükseklik, şehir. Net teklif için neleri paylaşmalısınız?',
    kicker: 'Duvar resmi · Fiyat',
    h1: 'Duvar resmi fiyatları neye göre değişir?',
    lead: 'En sık gelen soru: “Metrekaresi ne kadar?” Ama iki duvar asla birbirinin aynı değil. Duvar resmi fiyatını gerçekte neyin belirlediğini açıkça anlatıyorum.',
    summary: 'Duvar resmi fiyatı sabit bir metrekare ücretiyle belirlenmez; duvarın büyüklüğü, tasarımın detayı, yüzeyin durumu, çalışma yüksekliği (iskele ya da vinç ihtiyacı) ve şehir fiyatı belirleyen başlıca etkenlerdir. Net teklif için duvarın fotoğrafı, ölçüsü ve istenen tarz yeterlidir.',
    images: [G.vinc, G.detay, as(G.ayvalik, 'Özel bir konut için el boyaması duvar resmi, Ayvalık')],
    sections: [
      { h: 'Fiyatı belirleyen etkenler', p: [], list: [
        'Alan (m²): duvar büyüdükçe boya ve işçilik artar; ama aşağıdaki etkenler aynı ölçüdeki iki duvarın fiyatını çok farklı yapabilir.',
        'Tasarımın detayı: sade renk alanları ile ayrıntılı bir portre ya da gerçekçi bir manzara arasında saatlerce fark vardır.',
        'Yüzeyin durumu: dökülen sıva, nem, eski boya ya da pürüzlü yüzey önce onarım ve astar gerektirebilir.',
        'Yükseklik ve erişim: merdivenle ulaşılan bir oda duvarı ile vinç ya da iskele gereken bir bina cephesi aynı değildir.',
        'İç ya da dış mekân: dış mekânda dayanıklılık için ek katmanlar, koruyucu vernik ve hava koşullarına göre esnek takvim gerekir.',
        'Şehir ve ulaşım: başka bir şehirde yapılacak işlerde yol ve konaklama kapsama eklenir.',
        'Süre ve takvim: acil teslim istenen işlerde çalışma planı değişir.',
      ] },
      { h: 'm² fiyatı neden yanıltıcı olabilir?', p: [
        'İnternette görülen metrekare fiyatları genellikle tek renk boyama ya da hazır şablonlar içindir. El boyaması bir duvar resminde ise asıl emek tasarımda ve detayda. 10 m²’lik ayrıntılı bir resim, 30 m²’lik sade bir desenden daha uzun sürebilir. Bu yüzden her duvar için ayrı ve net bir fiyat veriyorum.',
      ] },
      { h: 'Size net fiyat verebilmem için', p: ['Şu bilgiler yeterli:'], list: [
        'Duvarın önden bir fotoğrafı',
        'Yaklaşık genişlik ve yükseklik',
        'İç mekân mı, dış mekân mı; kaçıncı kat',
        'Mekânın türü: ev, kafe, okul, cephe…',
        'Aklınızdaki fikir ya da beğendiğiniz örnekler',
        'Şehir ve düşündüğünüz tarih',
      ] },
      { h: 'Bütçeye göre tasarım', p: [
        'Bütçenizi baştan paylaşırsanız tasarımı ona göre kuruyorum: daha sade bir kompozisyon, daha az renk ya da duvarın bir bölümüne odaklanan bir tasarımla aynı etkiyi bütçenize uygun hâle getirmek çoğu zaman mümkün.',
      ] },
      { h: 'Fiyatı belirleyen etkenler bir bakışta', p: [], table: { head: ['Etken', 'Fiyatı nasıl etkiler?'], rows: [
        ['Duvarın büyüklüğü', 'Alan büyüdükçe boya ve işçilik artar; büyük alanlarda metrekare başına maliyet genellikle düşer.'],
        ['Tasarımın detayı', 'Portre ve gerçekçi resimler, düz renk alanlarından çok daha uzun sürer.'],
        ['Yüzeyin durumu', 'Kabarmış, nemli ya da sıvasız duvarlar önce onarım ve astar ister.'],
        ['Çalışma yüksekliği', 'Merdiven yetmeyen yerlerde iskele ya da vinç gerekir.'],
        ['Konum ve şehir', 'Yol, konaklama ve çalışma günlerinin sayısı hesaba katılır.'],
        ['İç ya da dış mekân', 'Dış mekânda dayanıklı boya, UV vernik ve hava koşulları belirleyicidir.'],
      ] } },
    ],
    faq: [
      { q: 'Duvar resmi m² fiyatı nasıl hesaplanıyor?', a: 'Alan bir başlangıç noktası ama tek başına belirleyici değil. Tasarım detayı, yüzeyin durumu, yükseklik ve şehir fiyatı en az alan kadar etkiliyor.' },
      { q: 'Fiyat teklifi almak ücretli mi?', a: 'Hayır. Duvarın fotoğrafını ve ölçüsünü paylaşmanız yeterli; size ücretsiz bir fiyat önerisiyle dönüyorum.' },
      { q: 'Boya ve malzeme fiyata dahil mi?', a: 'Evet. Verdiğim fiyata boya, malzeme ve uygulama dahil. İskele, vinç ya da yüzey onarımı gerekiyorsa bunları baştan ayrıca belirtiyorum.' },
      { q: 'Graffiti fiyatları duvar resminden farklı mı?', a: 'Aynı etkenlere bağlı. Yazı ve renk ağırlıklı bir grafiti, ayrıntılı bir resimsel muraldan genellikle daha hızlı ilerler; bu da fiyata yansır.' },
    ],
    cta: { h: 'Duvarınız için fiyat alın', p: 'Duvarın fotoğrafını ve ölçüsünü gönderin; size net bir fiyat ve tasarım önerisi hazırlayayım.' },
  },
  {
    slug: 'okul-duvar-resmi', group: 'duvar', nav: 'Okul duvar resmi', kind: 'Service',
    gallery: 'Okul duvar resmi örnekleri',
    title: 'Okul Duvar Resmi — Bahçe ve Koridor | Aybars Yücel',
    description: 'İlkokul, ortaokul, lise ve kreşler için okul duvar resmi. Bahçe duvarı, koridor ve sınıf muralları; öğrencilerle birlikte boyama atölyeleri ve örnek projeler.',
    kicker: 'Duvar resmi · Okul',
    h1: 'Okul duvar resmi: öğrencilerin sahiplendiği duvarlar',
    lead: 'İzmir Fen Lisesi’nden Eskişehir Bilnet Okulları’na, Ankara Eryaman Ortaokulu’ndan köy okullarına kadar pek çok okulun duvarını boyadım. Okulunuzun hikâyesini duvara taşıyalım.',
    summary: 'Okul duvar resmi; okul bahçesi, koridor, kantin ya da sınıf duvarlarına okulun kimliğine ve öğrencilere göre tasarlanan resimlerdir. Aybars Yücel İzmir, Eskişehir ve Ankara’daki okullarda duvar resimleri yaptı ve isteğe göre tasarım sürecine öğrencileri de atölyelerle dahil ediyor.',
    images: [G.fen, G.bilnet, G.eryaman, as(G.boyama, 'Çocuklarla birlikte yapılan duvar boyama atölyesi'), as(G.atolye, 'Öğrencilerle resim atölyesi')],
    sections: [
      { h: 'Okul duvarına resim neden önemli?', p: [
        'Okul, çocukların ve gençlerin günlerinin büyük kısmını geçirdiği yer. Renkli, anlamlı bir duvar resmi okul bahçesini ve koridorları daha sıcak, daha davetkâr ve daha “bizim” hâle getirir. İyi bir okul muralı aynı zamanda bir öğrenme aracıdır: bilim, doğa, şehir ya da okulun kendi tarihi duvarda anlatılabilir.',
      ] },
      { h: 'Okullarda nerelere çalışıyorum?', p: [], list: [
        'Okul bahçesi ve çevre duvarları',
        'Koridor, merdiven boşluğu ve giriş holü',
        'Kütüphane, laboratuvar ve sınıf duvarları',
        'Spor salonu ve kantin',
        'Kreş ve anaokulu oyun alanları',
      ] },
      { h: 'Öğrencilerle birlikte boyama', p: [
        'İstenirse tasarım sürecine öğrencileri de dahil ediyorum: kısa bir atölyeyle fikirlerini topluyor, çizimlerinden yola çıkarak tasarımı oluşturuyorum. Uygulamanın bazı bölümlerini öğrencilerle birlikte boyamak, duvarı onların gerçekten sahiplendiği bir esere dönüştürüyor.',
      ] },
      { h: 'Okul projelerinde süreç', p: [], list: [
        'Okul yönetimiyle tanışma, duvarların incelenmesi',
        'Konu ve tasarımın birlikte belirlenmesi (müfredat, okulun kimliği, şehir)',
        'Tasarım onayı ve takvim: genellikle ders saatleri ya da tatil dönemine göre',
        'Uygulama, isteğe bağlı öğrenci atölyesi ve teslim',
      ] },
      { h: 'Güvenlik ve malzeme', p: [
        'Okullarda çalışırken öğrencilerin bulunmadığı saatleri ya da tatil dönemlerini tercih ediyor, çalışma alanını güvenli biçimde ayırıyorum. Öğrenci atölyelerinde çocukların kullanımına uygun su bazlı boyalarla çalışılıyor.',
      ] },
    ],
    faq: [
      { q: 'Okul duvar resmi ne kadar sürede biter?', a: 'Bir koridor ya da bahçe duvarı genellikle birkaç gün sürer. Büyük ve çok duvarlı projeleri ders takvimini aksatmayacak şekilde planlıyoruz.' },
      { q: 'Öğrenciler de boyamaya katılabilir mi?', a: 'Evet. Tasarım ve uygulamanın bir bölümünü öğrencilerle birlikte yapmak, okul projelerinde en sevdiğim yöntem.' },
      { q: 'Hangi konular okul duvarına uygun?', a: 'Doğa ve bilim, şehrin simgeleri, okulun tarihi, değerler ve hayaller en sık çalıştığım konular. Konuyu okulun yaş grubuna ve kimliğine göre birlikte seçiyoruz.' },
    ],
    cta: { h: 'Okulunuzun duvarını birlikte tasarlayalım', p: 'Okul projelerim ve diğer tüm duvar çalışmalarım Grafiti – Duvar sanatı sayfasında.' },
  },
  {
    slug: 'kafe-duvar-resmi', group: 'duvar', nav: 'Kafe ve restoran duvar resmi', kind: 'Service',
    gallery: 'Cafe ve restoran duvar resmi örnekleri',
    title: 'Kafe ve Restoran Duvar Resmi | Aybars Yücel',
    description: 'Kafe, restoran, bar ve otel için mekâna özel duvar resmi ve grafiti. Markanıza uygun tasarım, fotoğraf çekilen duvarlar ve hızlı uygulama.',
    kicker: 'Duvar resmi · Kafe & restoran',
    h1: 'Kafe ve restoran duvar resmi',
    lead: 'Müşterilerinizin fotoğraf çekmek için sıraya girdiği bir duvar, en iyi reklamınızdır. Kafe, restoran, bar ve oteller için markanıza özel duvar resimleri tasarlayıp uyguluyorum.',
    summary: 'Cafe duvar resmi, kafe ve restoranların markasına ve atmosferine göre tasarlanan, misafirlerin fotoğraf çektirdiği bir duvar yaratan el boyaması resimdir. Aybars Yücel kafe, restoran ve oteller için mekâna özel duvar resmi ve grafiti yapıyor; uygulamayı mekânın çalışma saatlerine göre planlıyor.',
    images: [G.junk, G.chi, G.paydos, as(G.coffee, 'Kafe girişi için seramik mozaik tabela: COFFEE'), G.benetton],
    sections: [
      { h: 'Cafe duvar resmi mekânınıza ne katar?', p: [
        'İyi tasarlanmış bir duvar, mekânın kimliğini ilk bakışta anlatır. Konuklar o duvarın önünde fotoğraf çekip paylaşır; mekânınız sosyal medyada kendiliğinden görünür olur. Üstelik bir duvar resmi, aynı etkiyi yaratan pek çok dekorasyon seçeneğinden daha uzun ömürlüdür.',
      ] },
      { h: 'Neler yapıyorum?', p: [], list: [
        'Mekânın adını ya da logosunu içeren tabela duvarları',
        'Menünüzle, mutfağınızla ya da şehrinizle ilgili illüstrasyonlar',
        'Fotoğraf köşeleri: konukların önünde poz verdiği duvarlar',
        'Bar önü, tezgâh ve tuvalet gibi küçük ama dikkat çeken yüzeyler',
        'Dış cephe ve bahçe duvarları',
        'Mozaik ve seramik tabelalar',
      ] },
      { h: 'Markanıza göre tasarım', p: [
        'Tasarıma başlamadan önce mekânınızın menüsünü, renklerini, müziğini ve hedef kitlenizi konuşuyoruz. Böylece duvar, dekorasyonun bir parçası değil, markanızın bir uzantısı oluyor. İki ya da üç tasarım önerisi hazırlıyor, birlikte seçiyoruz.',
      ] },
      { h: 'İşletmenizi aksatmadan', p: [
        'Uygulamayı mekânın kapalı olduğu saatlere ya da günlere göre planlıyorum. Bir kafe duvarı çoğu zaman bir ya da iki günde bitiyor; açılış öncesi yetişmesi gereken işlerde takvimi baştan netleştiriyoruz.',
      ] },
    ],
    faq: [
      { q: 'Kafe duvar resmi kaç günde biter?', a: 'Ortalama bir kafe duvarı bir ya da iki gün sürer. Büyük ve detaylı tasarımlar için takvimi birlikte planlıyoruz.' },
      { q: 'Uygulama sırasında mekânı kapatmak gerekiyor mu?', a: 'Genellikle hayır. Kapalı saatlerde ya da tatil gününde çalışarak işletmenizi aksatmamaya özen gösteriyorum.' },
      { q: 'Logomuz duvara uygulanabilir mi?', a: 'Evet. Logonuzu ya da mekân adınızı duvar resmine, grafiti yazısına ya da mozaik tabelaya dönüştürebiliyorum.' },
      { q: 'Otel ve pansiyonlar için de çalışıyor musunuz?', a: 'Evet. Ayvalık’taki Chi Otel ve Paydos Otel gibi pek çok otelin teras, havuz ve lobi duvarlarını boyadım.' },
    ],
    cta: { h: 'Mekânınıza özel bir duvar tasarlayalım', p: 'Kafe, otel ve diğer tüm duvar çalışmalarımı görün, mekânınız için bana ulaşın.' },
  },
  {
    slug: 'bahce-duvari-resmi', group: 'duvar', nav: 'Bahçe duvarı ve ev duvar resmi', kind: 'Service',
    gallery: 'Ev ve bahçe duvar resmi örnekleri',
    title: 'Bahçe Duvarı Resmi ve Ev Duvar Resmi | Aybars Yücel',
    description: 'Bahçe duvarı, salon, çocuk odası ve ev cephesi için el boyaması duvar resmi. Dış mekâna dayanıklı boyalar, mekâna özel tasarım ve örnek işler.',
    kicker: 'Duvar resmi · Ev & bahçe',
    h1: 'Bahçe duvarı resmi ve ev duvar resimleri',
    lead: 'Bahçenizin boş duvarını bir manzaraya, salonunuzu bir galeriye, çocuğunuzun odasını bir masal dünyasına dönüştürelim. Ev ve bahçe duvarları için size özel resimler yapıyorum.',
    summary: 'Bahçe duvarı ve ev duvar resimleri, dış mekâna dayanıklı boyalarla ya da iç mekânda salon, çocuk odası ve koridor duvarlarına, evin renklerine göre elle boyanan resimlerdir. Bir oda duvarı genellikle bir ya da iki günde biter; büyük cepheler birkaç hafta sürebilir.',
    images: [
      as(G.ayvalik, 'Ayvalık’ta bir evin duvarına el boyamasıyla yapılmış resim'),
      G.bungalov,
      as(G.pizza, 'Bahçedeki pizza fırınına uygulanmış dekoratif mozaik'),
      as(G.sutun, 'Bahçede çiçek desenli mozaikle kaplanmış sütun'),
      as(G.karavan, 'Sprey boyayla baştan boyanmış karavan'),
    ],
    sections: [
      { h: 'Bahçe duvarı resmi', p: [
        'Bahçe duvarı, evin en büyük ama çoğu zaman en ihmal edilen yüzeyidir. Doğa, deniz, bitki ve hayvan motifleri ya da soyut renk alanlarıyla bahçeyi daha geniş, daha yeşil ve daha sıcak gösteren duvarlar tasarlıyorum.',
        'Dış mekânda güneşe ve yağmura dayanıklı sprey boyalar kullanıyorum; güneşi doğrudan alan duvarlarda koruyucu vernikle renklerin ömrünü uzatıyorum. Bahar ve yaz, bahçe duvarı için en uygun dönem; takvimi erkenden planlamak iyi olur.',
      ] },
      { h: 'Salon duvar resmi, çocuk odası ve oda duvar resimleri', p: ['Ev içinde dekoratif duvar resmi, hazır bir dekorasyon duvar resmi ya da baskıdan farklı olarak evin karakterini taşır; tasarımı mobilyalarınıza, ışığa ve renklerinize göre yapıyorum.'], list: [
        'Salon: evin karakterini belirleyen tek bir güçlü duvar',
        'Çocuk odası ve bebek odası: hayvanlar, masallar, gökyüzü',
        'Genç odası: grafiti yazısı ve karakterler',
        'Merdiven ve koridor: dar ve uzun yüzeyler için akan kompozisyonlar',
        'Mutfak: seramik pano ya da duvar resmi',
      ] },
      { h: 'Dış cephe ve bahçe öğeleri', p: [
        'Ev cephesi, garaj kapısı, havuz çevresi, pizza fırını, çeşme ve sütunlar da çalıştığım yüzeyler arasında. Duvar resmini mozaik ya da seramik karo ile birleştirerek bahçede kalıcı ve dokulu alanlar oluşturabiliyorum.',
      ] },
      { h: 'Süreç', p: [
        'Duvarın fotoğrafını ve ölçüsünü aldıktan sonra evinizin renklerine ve sizin zevkinize göre tasarım önerileri hazırlıyorum. Onaydan sonra uygulama genellikle bir ile birkaç gün sürüyor. İç mekânda mobilyaları ve zemini koruyarak, temiz bir şekilde çalışıyorum.',
      ] },
    ],
    faq: [
      { q: 'Bahçe duvarı resmi ne kadar dayanır?', a: 'Kaliteli dış mekân sprey boyalarıyla ve sağlam bir yüzeyde yıllarca. Güneşi doğrudan alan duvarlarda koruyucu vernik renklerin ömrünü uzatır.' },
      { q: 'Çocuk odasında sprey boya güvenli mi?', a: 'Uygulama sırasında odayı havalandırıyor ve boyanın tamamen kurumasını bekliyoruz. Kuruduktan sonra duvar güvenle kullanılabilir; gerektiğinde iç mekânda fırça ile su bazlı boyalarla da çalışıyorum.' },
      { q: 'Kiracıyım, duvar resmi yaptırabilir miyim?', a: 'Mülk sahibinin onayıyla evet. İsterseniz taşınırken kolayca üzeri boyanabilecek bir tasarım da planlayabiliriz.' },
      { q: '3 boyutlu manzara resmi yapıyor musunuz?', a: 'Evet. Bahçe duvarını uzayan bir manzaraya ya da açılan bir kapıya dönüştüren perspektifli tasarımlar yapıyorum.' },
    ],
    cta: { h: 'Evinizin duvarı için bir fikir konuşalım', p: 'Ev ve bahçe dahil tüm duvar çalışmalarımı görün, bana oradan ulaşın.' },
  },
  // ───────────────────────────── ATÖLYE VE TABLO ─────────────────────────────
  {
    slug: 'sanat-atolyesi', group: 'sanat', nav: 'Sanat atölyeleri', kind: 'Service',
    gallery: 'Atölyelerimden kareler',
    link: { href: '/sanatci#atolyeler', go: 'Atölye ve söyleşilerimi görün', wa: 'Merhaba Aybars, atölye için görüşmek istiyorum.' },
    title: 'Seramik, Mozaik ve Resim Atölyesi | Aybars Yücel',
    description: 'Herkese açık sanat atölyeleri; okul, şirket, belediye ve festivaller için seramik, mozaik, resim ve duvar boyama atölyeleri. Çocuklar ve yetişkinler için.',
    kicker: 'Atölyeler',
    h1: 'Sanat atölyesi: seramik, mozaik, resim ve duvar boyama',
    lead: 'Herkese açık atölyeler düzenliyor, okullara, şirketlere, belediyelere ve festivallere de atölye götürüyorum. Çocuklarla da yetişkinlerle de aynı şeyi amaçlıyorum: kısa sürede kendi elinizle bir şey üretmenin keyfini yaşamanız.',
    summary: 'Aybars Yücel herkese açık sanat atölyeleri düzenliyor; ayrıca okullar, şirketler, belediyeler ve festivaller için seramik, mozaik, resim ve duvar boyama atölyeleri yapıyor. Atölyeler çocuklara ve yetişkinlere uygun, deneyim gerektirmiyor; tek seans genellikle 2–3 saat sürüyor ve malzemeler sanatçı tarafından getiriliyor.',
    images: [
      as(G.atolye, 'Aybars Yücel’in çocuklarla yaptığı sanat atölyesi'),
      as(G.boyama, 'Çocuk sanat atölyesinde birlikte duvar boyama'),
      s('hero-koy-atolyesi', 'Köy atölyesi', 'Duvar boyama', 'Köyde çocuklarla yapılan resim atölyesinde boyanmış tavus kuşu duvarı'),
      s('denizli-otobus-atolyesi', 'Otobüsümü Tasarlıyorum', 'Denizli Büyükşehir Belediyesi', 'Denizli’de Otobüsümü Tasarlıyorum atölyesinde otobüs tasarımı boyayan çocuklar'),
      s('kahev-cocuklar', 'Köy okulu', 'KAHEV ile', 'KAHEV iş birliğiyle köy okulunda çocuklarla resim atölyesi'),
      s('festival-gece', 'Festival', 'Canlı boyama', 'Gece festivalinde seyirci önünde panolara canlı boyama'),
    ],
    sections: [
      { h: 'Kimler için?', p: ['Atölyelerimi katılımcıya ve amaca göre baştan kuruyorum. Şimdiye kadar düzenlediklerim:'], list: [
        'Herkese açık atölyeler: yetişkinler ve çocuklar için, önceden duyurulan tarihlerde',
        'Okullar: ilkokul, ortaokul ve lise öğrencileri için ders saati ya da proje haftası atölyeleri',
        'Şirketler: takım etkinliği olarak ortak bir eser üretilen atölyeler',
        'Belediyeler ve kamu projeleri: mahalle, park ve kültür merkezi etkinlikleri',
        'Festivaller ve etkinlikler: canlı boyama ve katılımlı atölye alanları',
        'Özel gruplar: arkadaş grupları, dernekler ve kutlamalar',
      ] },
      { h: 'Seramik atölyesi', p: [
        'Seramik atölyesinde katılımcılar kendi karolarını ya da küçük objelerini tasarlayıp sır altı boyalarla boyuyor. İsteğe göre kille şekillendirme de yapıyoruz. Atölyeden sonra işleri fırınlıyorum; fırınlama ve soğuma birkaç gün sürdüğü için eserler atölyeden sonra teslim ediliyor.',
        'Okullarda ve kurumlarda katılımcıların boyadığı karoları bir araya getirip ortak bir seramik pano yapmak da mümkün. Böylece atölye kalıcı bir esere dönüşüyor.',
      ] },
      { h: 'Mozaik atölyesi', p: [
        'Mozaik atölyesinde seramik ve cam parçaları kesmeyi, dizmeyi ve derz yapmayı öğreniyoruz. Katılımcılar küçük bir pano, ayna çerçevesi, kapı numarası ya da bardak altlığı gibi bir eserle ayrılıyor.',
        'Mozaik yavaş ve tekrar eden yapısıyla insanı sakinleştiren bir uğraş; birçok katılımcı bunun için “mozaik terapi” diyor. Bu yüzden yetişkin atölyelerinde özellikle sevilen bir teknik.',
      ] },
      { h: 'Resim ve duvar boyama atölyesi', p: [
        'Resim atölyelerinde akrilik boyayla tuval ve kâğıt üzerine çalışıyoruz. Duvar boyama atölyelerinde ise önce birlikte bir tasarım çıkarıyor, sonra okulun, parkın ya da kurumun duvarını katılımcılarla birlikte boyuyoruz. Gençler ve yetişkinler için sprey boyayla grafiti tekniklerine giriş atölyeleri de yapıyorum.',
        'Denizli Büyükşehir Belediyesi ile yaptığımız “Otobüsümü Tasarlıyorum” atölyesinde çocuklar kendi şehir otobüslerini tasarladı. KAHEV ile köy okullarında da çocuklarla birlikte çalışıp duvar resimleri yaptık.',
      ] },
      { h: 'Çocuk sanat atölyesi', p: [
        'Çocuk atölyelerinde içeriği yaşa göre ayarlıyorum: küçük yaş grubunda renk ve dokuyla serbest çalışma, büyük yaş grubunda tasarım ve teknik. Çocuklarla su bazlı, kokusuz ve güvenli boyalar kullanıyorum; sprey boyayı yalnızca gençlerle, açık havada ve maskeyle kullanıyoruz.',
      ] },
      { h: 'Atölyeyi nasıl planlıyoruz?', p: [
        'Bana katılımcı sayısını, yaş grubunu, tarihi ve atölyenin yapılacağı yeri yazmanız yeterli. Tek seanslık atölyeler genellikle 2–3 saat sürüyor; ortak bir duvar ya da pano üretilecekse birkaç güne yayılabiliyor. Tüm malzemeyi ben getiriyorum; katılımcıların yalnızca kirlenebilecek kıyafetlerle gelmesi yeterli. Türkiye’nin her yerinde atölye yapabiliyorum.',
      ] },
    ],
    faq: [
      { q: 'Herkese açık atölye tarihlerini nereden öğrenebilirim?', a: 'Herkese açık atölyeleri Instagram hesabımdan duyuruyorum. Yaklaşan bir atölye olup olmadığını WhatsApp’tan da sorabilirsiniz.' },
      { q: 'Daha önce deneyim gerekiyor mu?', a: 'Hayır. Atölyeler hiç deneyimi olmayanlara göre kurgulanıyor. Teknikleri baştan gösteriyorum, herkes kendi hızında ilerliyor.' },
      { q: 'Kaç kişiyle yapılabilir?', a: 'Seramik ve mozaik atölyelerini rahat çalışılabilmesi için genellikle 8–20 kişilik gruplarla yapıyorum. Duvar boyama ve festival atölyelerinde katılımcı sayısı çok daha fazla olabilir; gruplara bölerek çalışıyoruz.' },
      { q: 'Atölye nerede yapılıyor?', a: 'Herkese açık atölyeler duyurduğum mekânda yapılıyor. Okul, şirket ve kurum atölyelerini sizin mekânınızda, masa ve su erişimi olan bir alanda yapabiliyoruz.' },
      { q: 'Atölye ücreti neye göre belirleniyor?', a: 'Katılımcı sayısına, atölyenin süresine, kullanılan malzemeye (seramikte fırınlama dahil) ve yere göre. Bilgileri yazarsanız size özel bir teklif hazırlıyorum.' },
    ],
    cta: { h: 'Bir atölye planlayalım', p: 'Katılımcı sayısını, yaş grubunu ve tarihi yazın; size uygun bir seramik, mozaik ya da resim atölyesi önereyim.' },
  },
  {
    slug: 'kisiye-ozel-tablo', group: 'sanat', nav: 'Kişiye özel tablo', kind: 'Service',
    gallery: 'Tablolarımdan örnekler',
    link: { href: '/iletisim', go: 'Tablo siparişi için yazın', wa: 'Merhaba Aybars, kişiye özel tablo için görüşmek istiyorum.' },
    title: 'Kişiye Özel Tablo — Elde Boyanmış Tuval | Aybars Yücel',
    description: 'Fotoğraftan portre, evcil hayvan, ev ve şehir tabloları. Akrilik, yağlı boya ve sprey ile elde boyanan kişiye özel tuval tablolar; hediye için de.',
    kicker: 'Sipariş üzerine · Tuval tablo',
    h1: 'Kişiye özel tablo: elde boyanmış tuval tablolar',
    lead: 'Bir fotoğraftan portre, sevdiğiniz bir hayvan, büyüdüğünüz ev ya da salonunuzun duvarına özel bir kompozisyon… Her türlü tuval tabloyu sipariş üzerine, baştan sona elde boyuyorum.',
    summary: 'Kişiye özel tablo; fotoğraftan portre, evcil hayvan, ev ya da şehir gibi konuların sipariş üzerine tuvale elle boyanmasıdır. Aybars Yücel akrilik, yağlı boya ve sprey boyayla her ölçüde tablo yapıyor; akrilik bir tablo genellikle 1–3 hafta, yağlı boya bir tablo 3–6 hafta sürüyor.',
    images: [
      s('mama-tablolar', 'Mama', 'Kişisel sergi · Eskişehir', 'Aybars Yücel’in Mama sergisinden renkli kadın portresi tabloları'),
      s('portre-yuz-boyarken', 'Portre', 'Sprey boya', 'Aybars Yücel sprey boyayla bir portre boyarken'),
      s('mixer-aslan-gravur', 'Aslan', 'Gravür · Mixer Galeri', 'Aybars Yücel’in mekanik detaylı aslan gravürü'),
      as(G.chi, 'Aybars Yücel’in renkli kadın portresi çalışması'),
    ],
    sections: [
      { h: 'Baskı değil, elde boyanmış tablo', p: [
        '“Kişiye özel tablo” diye aradığınızda karşınıza çıkan ürünlerin çoğu bir fotoğrafın tuvale basılmış hâli. Benim yaptığım tablolar ise fırça ve boyayla, baştan sona elde boyanıyor. Her tablo tek; aynısı bir daha yapılmıyor.',
        'Duvarlarda ve sergilerde geliştirdiğim renkli, katmanlı üslubu tuvale taşıyorum. İsterseniz fotoğrafa çok yakın gerçekçi bir resim, isterseniz renkleri ve kompozisyonu yorumlanmış daha özgün bir tablo yapabiliyoruz.',
      ] },
      { h: 'Hangi tabloları yapıyorum?', p: [], list: [
        'Fotoğraftan portre: kişi, çift, aile ya da çocuk portresi',
        'Evcil hayvan tablosu: kedi, köpek ve diğer dostlarınız',
        'Ev, şehir ve anı tabloları: büyüdüğünüz ev, tanıştığınız şehir, bir yolculuk',
        'İsme ya da yazıya özel tablolar: isim, tarih ya da bir cümle içeren kompozisyonlar',
        'Salon ve ofis için büyük boy tablolar: mekânın renklerine göre tasarlanan kompozisyonlar',
        'Soyut ve renk çalışmaları',
      ] },
      { h: 'Teknik: akrilik, yağlı boya, sprey', p: [
        'Akrilik hızlı kurur ve canlı renkler verir; çoğu siparişte bunu öneriyorum. Kişiye özel yağlı boya tablo isterseniz daha derin tonlar ve katmanlı bir yüzey elde ediyoruz, ama kuruma süresi daha uzun. Duvarlarda kullandığım sprey boyayla ise grafiti estetiğine yakın, enerjik tablolar yapıyorum. Çoğu zaman bu teknikleri bir arada kullanıyorum.',
      ] },
      { h: 'Ölçü', p: [
        'Küçük bir köşe için 30×40 cm’den salon duvarı için 100×150 cm ve üzerine kadar her ölçüde çalışıyorum. Tablonun asılacağı duvarın fotoğrafını görürsem en doğru ölçüyü ve yönü (dikey ya da yatay) birlikte seçebiliyoruz.',
      ] },
      { h: 'Hediye tablo', p: [
        'Kişiye özel tablo, doğum günü, yıl dönümü, ev hediyesi, anneler ve babalar günü için akılda kalan bir hediye. Tek şartı zaman: tablonun boyanıp kuruması ve size ulaşması için hediye tarihinden en az birkaç hafta önce yazmanızı öneriyorum.',
      ] },
      { h: 'Süreç', p: [
        'Fotoğrafınızı ya da fikrinizi gönderiyorsunuz. Size ölçü, teknik ve kompozisyon için bir eskiz öneriyorum; onayınızdan sonra boyamaya başlıyorum. Akrilik bir tablo genellikle 1–3 hafta, yağlı boya bir tablo kuruma süresiyle 3–6 hafta sürüyor. Bitmiş tabloyu koruyucu verniklerle kaplıyor, özenle paketleyip Türkiye’nin her yerine gönderiyorum.',
      ] },
    ],
    faq: [
      { q: 'Fotoğraftan tablo yapıyor musunuz?', a: 'Evet. Net ve ışığı iyi bir fotoğraf yeterli. Birden fazla fotoğrafı tek bir kompozisyonda birleştirmek de mümkün.' },
      { q: 'Tablo çerçeveli mi geliyor?', a: 'Tablolar tuval şasesine gerili olarak geliyor ve çerçevesiz de asılabiliyor. İsterseniz çerçeveli olarak da hazırlıyorum.' },
      { q: 'Eskizi görmeden başlıyor musunuz?', a: 'Hayır. Boyamaya başlamadan önce kompozisyonu ve renkleri birlikte netleştiriyoruz; böylece sonuç sizi şaşırtmıyor.' },
      { q: 'Tablonun fiyatı neye göre belirleniyor?', a: 'Ölçüye, tekniğe, figür sayısına ve detay miktarına göre. Fikrinizi ve istediğiniz ölçüyü yazarsanız size özel bir fiyat veriyorum.' },
      { q: 'Duvar resmi olarak da yapabilir misiniz?', a: 'Evet. Aynı resmi tuval yerine doğrudan duvarınıza da boyayabilirim; bunun için duvar resmi sayfama göz atabilirsiniz.' },
    ],
    cta: { h: 'Size özel bir tablo boyayalım', p: 'Fotoğrafınızı ya da fikrinizi ve istediğiniz ölçüyü gönderin; size bir eskiz ve teklif hazırlayayım.' },
  },
];

export const seoBySlug = Object.fromEntries(seoPages.map((p) => [p.slug, p]));
export const seoGroups = (Object.keys(groups) as SeoGroup[]).map((g) => ({ id: g, ...groups[g], pages: seoPages.filter((p) => p.group === g) }));
