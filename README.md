# Aybars Yücel web sitesi

Muralist ve seramik sanatçısı Aybars Yücel'in portfolyo ve iletişim sitesi.

**Canlı adres:** https://www.aybarsyucel.com

Sitenin amacı ziyaretçiyi WhatsApp'a ya da iletişim formuna ulaştırmaktır. Tamamı statik HTML'dir: sunucu kodu, veritabanı ve yönetim paneli yoktur. İçerik koddan değiştirilir, derlenir ve Cloudflare'e yüklenir.

## İçindekiler

- [Hızlı başlangıç](#hızlı-başlangıç)
- [Teknolojiler](#teknolojiler)
- [Klasör yapısı](#klasör-yapısı)
- [Sayfalar](#sayfalar)
- [İçerik güncelleme](#içerik-güncelleme)
- [İletişim formu](#iletişim-formu)
- [Ölçüm](#ölçüm)
- [SEO ve yapay zekâ görünürlüğü](#seo-ve-yapay-zekâ-görünürlüğü)
- [Yayına alma](#yayına-alma)
- [Cloudflare ayarları](#cloudflare-ayarları)
- [İçerik ve tasarım kuralları](#içerik-ve-tasarım-kuralları)
- [Repoda olmayanlar](#repoda-olmayanlar)
- [Sorun giderme](#sorun-giderme)

## Hızlı başlangıç

Node.js 22 önerilir (Astro'nun kabul ettiği sürümler: 18.20.8, 20.3 ve üzeri 20.x, 22 ve üzeri).

```bash
git clone https://github.com/merlhn/aybarsyucel.git
cd aybarsyucel
npm ci
npm run dev
```

Site http://localhost:4321 adresinde açılır. Ortam değişkeni ya da gizli anahtar gerekmez.

> Yereldeki form da canlı Google tablosuna yazar. Deneme yaparken bunu unutmayın.

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu (port 4321) |
| `npm run build` | Siteyi `dist/` klasörüne derler |
| `npm run preview` | Derlenmiş siteyi yerelde açar |
| `npx wrangler@4 dev --port 8787 --local` | `dist/` klasörünü Cloudflare davranışıyla açar; `_redirects`, `_headers` ve 404 burada denenir |
| `npm run deploy` | Derler ve **canlıya yükler** |
| `npm run indexnow` | Yayından sonra adresleri IndexNow ile Bing ve Yandex gibi motorlara bildirir |
| `npm run gorseller` | Yalnızca `public/img/projeler/*.jpg` için WebP ve paylaşım görseli üretir (Python ve Pillow gerekir) |

## Teknolojiler

- **Astro 5:** statik site üretimi. Bileşenlerdeki küçük betikler TypeScript, ayrı bir arayüz kütüphanesi yok.
- **CSS:** tek dosya, `src/styles/global.css`. Renkler ve ölçüler en üstte `:root` içinde.
- **Yazı tipi:** Inter, `@fontsource-variable/inter` ile sitenin kendisinden sunulur.
- **Barındırma:** Cloudflare Workers Static Assets, Worker kodu olmadan.
- **Form:** Google Apps Script üzerinden Google Sheets.
- **Ölçüm:** Google Analytics 4.

## Klasör yapısı

```text
├── astro.config.mjs        Site adresi, site haritaları, robots.txt ve görsel ölçüleri
├── wrangler.jsonc          Cloudflare yayın ayarları
├── src/
│   ├── config.ts           Telefon, e-posta, sosyal hesaplar, form adresi, GA4 kimliği
│   ├── data/
│   │   ├── person.ts       Aybars'a ait olgular, biyografi ve basın bağlantıları
│   │   ├── seo.ts          19 SEO sayfasının bütün içeriği
│   │   └── llms.ts         llms.txt ve llms-full.txt metinleri
│   ├── layouts/Base.astro  Ortak <head>, yapısal veri, GA4 ve tıklama ölçümü
│   ├── components/         Menü, footer, form, görsel büyütme, logo, ikonlar
│   ├── pages/              Sayfalar
│   └── styles/global.css   Bütün stiller
├── public/
│   ├── img/                Sitede kullanılan görseller
│   ├── indir/              CV ve portfolyo PDF'leri
│   ├── _redirects          Eski site adreslerinden yönlendirmeler
│   ├── _headers            Güvenlik ve önbellek başlıkları
│   └── <anahtar>.txt       IndexNow doğrulama dosyası, silmeyin
├── form-google-sheets/     Form verisini tabloya yazan Apps Script
├── scripts/                IndexNow ve görsel hazırlama betikleri
├── seo/                    Anahtar kelime haritası, Wikidata taslağı
├── tasarim-brief/          İlk tasarım brifi ve referanslar
└── *.md                    SEO, GEO ve görsel çalışma notları
```

`tasarim-brief/` ve kökteki notlar çalışma geçmişidir, sitede yayınlanmaz. Bu README ile çelişirlerse README'yi esas alın.

## Sayfalar

Derleme 25 HTML dosyası üretir: 5 dönüşüm sayfası, 19 SEO sayfası ve 404.

### Dönüşüm sayfaları

| Adres | Dosya | İçerik |
| --- | --- | --- |
| `/` | `index.astro` | Karşılama, bölüm kutuları ve iş seçkisi |
| `/sanatci` | `sanatci.astro` | Biyografi, sergiler, atölyeler, sosyal sorumluluk, basın, PDF'ler |
| `/mural` | `mural.astro` | Duvar resmi ve grafiti işleri, referanslar, form |
| `/eserler` | `eserler.astro` | Sprey kutuları, seramik, mozaik ve diğer özel üretimler, form |
| `/iletisim` | `iletisim.astro` | İletişim kanalları ve mesaj formu |

Bu beş sayfanın görünümü, akışı ve adresi sabittir; onay almadan değiştirmeyin.

### SEO sayfaları

Hepsi `src/data/seo.ts` içindeki veriden, `src/pages/[slug].astro` şablonuyla üretilir. Google'dan gelen ziyaretçiyi bilgilendirip ilgili dönüşüm sayfasına yönlendirir.

| Grup | Sayfalar |
| --- | --- |
| Duvar resmi | `duvar-boyama-sanati`, `grafiti`, `grafiti-yazisi`, `3-boyutlu-duvar-resmi`, `mural-nedir`, `duvar-resmi-fiyatlari`, `okul-duvar-resmi`, `kafe-duvar-resmi`, `bahce-duvari-resmi` |
| Seramik | `seramik-pano`, `el-yapimi-seramik`, `tezgah-arasi-seramik`, `seramik-sanati` |
| Mozaik | `mozaik-pano`, `mozaik-tablo`, `mozaik-sanati`, `mozaik-tablo-fiyatlari` |
| Atölye ve tablo | `sanat-atolyesi`, `kisiye-ozel-tablo` |

## İçerik güncelleme

### Telefon, e-posta, sosyal hesaplar

`src/config.ts` dosyasını düzenleyin. `whatsapp` alanı başında `+` olmadan, ülke koduyla yazılır; `phoneDisplay` ekranda görünen hâlidir. İkisini birlikte değiştirin. PDF'ler bu ayardan etkilenmez.

### Biyografi ve olgular

`src/data/person.ts` yapısal veriyi, SEO sayfalarındaki yazar bilgisini ve `llms.txt` dosyasını besler. `/sanatci` sayfasında görünen metin, sayılar ve sergi listeleri ise `src/pages/sanatci.astro` içindedir. Bir bilgi değişince iki dosyaya da bakın.

### Yeni görsel

`mural`, `eserler` ve `sanatci` klasörlerinde görsellerin iki sürümü bulunur (PDF kapakları olan `kapak-*.webp` dosyaları hariç):

- `ad.webp`: büyük sürüm, genellikle 1400 px genişlik
- `ad-640.webp`: küçük sürüm, en fazla 640 px genişlik

Dosya adında Türkçe karakter ve boşluk kullanmayın. İki sürümü üretmek için, `foto.jpg` ve `yeni-is` kısımlarını değiştirerek proje klasöründe çalıştırın:

```bash
node -e 'const s=require("sharp"),[i,o]=process.argv.slice(1);for(const [w,e] of [[1400,""],[640,"-640"]])s(i).rotate().resize({width:w,withoutEnlargement:true}).webp({quality:80}).toFile(o+e+".webp")' foto.jpg public/img/mural/yeni-is
```

Sonra görseli ilgili sayfadaki listeye ekleyin. Örneğin `mural.astro` içindeki `works` listesine:

```js
{ slug: 'yeni-is', t: 'İşin adı', m: 'Şehir', c: 'okul' },
```

`c` değeri aynı dosyadaki `cats` listesindeki kategorilerden biri olmalı: `okul`, `otel`, `kamu`, `kurum`, `konut`, `yurtdisi`.

Görsellerin `width` ve `height` değerleri derlemede kendiliğinden yazılır. `/img/` dosyaları tarayıcıda 30 gün önbellekte kaldığı için bir görseli değiştirirken aynı adla üstüne yazmak yerine yeni ad verin.

### Yeni SEO sayfası

1. `src/data/seo.ts` içindeki `seoPages` listesine yeni kayıt ekleyin. Alanların açıklaması dosyanın başındaki `SeoPage` tanımındadır.
2. `slug` sayfanın adresi olur, `group` ise footer sütununu ve yönlendirilen sayfayı belirler.
3. `published` alanına yayın tarihini yazın. Var olan bir sayfanın metni değişince `updated` tarihini ekleyin.

Sayfa, footer bağlantısı, site haritası ve `llms.txt` kaydı derlemede kendiliğinden oluşur.

### PDF değiştirme

Dosyalar `public/indir/` içindedir. Bağlantılar bozulmasın diye aynı dosya adını koruyun. Bu klasör arama motorlarına kapalıdır (`X-Robots-Tag: noindex`).

### Yönlendirme ekleme

`public/_redirects` dosyasına `eski-adres yeni-adres 301` biçiminde satır ekleyin. Sonunda `/` olan ve olmayan hâl için ayrı satır gerekir.

## İletişim formu

Form `src/components/ContactForm.astro` bileşenidir ve şöyle çalışır:

1. Ad soyad, telefon, e-posta ve iki onay kutusu tarayıcıda kontrol edilir.
2. Bilgiler `SITE.formEndpoint` adresindeki Google Apps Script'e gönderilir.
3. Betik, tablodaki "Talepler" sayfasına yeni satır ekler.
4. İstek gönderilemezse bilgiler hazır bir WhatsApp mesajı olarak açılır.

Kaydedilenler: tarih, ad soyad, telefon, e-posta, mesaj, sayfa, form, KVKK onayı, iletişim onayı ve onay zamanı.

**Bilinen sınır:** Tarayıcı, Google'ın yanıtını okuyamaz (`no-cors`). İstek Google'a ulaştığı hâlde betik hata verirse ziyaretçi yine teşekkür mesajı görür. Bu yüzden form ya da betik değiştiğinde deneme kaydının tabloya düştüğünü gözle kontrol edin.

### Betiği yeniden kurma

`form-google-sheets/Code.gs` dosyasının başında adım adım kurulum vardır. Yeni dağıtımdan çıkan `/exec` adresini `src/config.ts` içindeki `formEndpoint` alanına yazıp siteyi yayına alın. Yeni talepte e-posta gelsin istenirse betikteki `BILDIRIM_EPOSTA` alanı doldurulur; repodaki sürümde boştur.

Repodaki `Code.gs` bir kopyadır. Burada değiştirmek Google'daki çalışan betiği değiştirmez.

## Ölçüm

GA4 kimliği `src/config.ts` içindeki `ga4` alanındadır; boş bırakılırsa takip kodu yüklenmez.

| Olay | Ne zaman | Parametreler |
| --- | --- | --- |
| `cta_click` | `data-cta` taşıyan bir öğeye tıklanınca | `cta`, `konum`, `sayfa` |
| `generate_lead` | Form kontrolden geçip gönderilirken | `form` |

Yeni bir düğmeyi ölçmek için `data-cta="tur:konum"` ekleyin, örneğin `data-cta="whatsapp:footer-ikon"`.

`generate_lead`, gönderimin sonucunu beklemeden oluşur. Gerçek talep sayısı için Google tablosunu esas alın.

## SEO ve yapay zekâ görünürlüğü

Derlemede kendiliğinden üretilenler:

- `sitemap-index.xml` ve `sitemap-0.xml`: 24 sayfa
- `sitemap-images.xml`: sayfalardaki görseller ve alt metinleri
- `robots.txt`: `astro.config.mjs` içinden üretilir, `public/` içinde aramayın
- `llms.txt` ve `llms-full.txt`: yapay zekâ araçları için düz metin özet ve tam içerik
- Yapısal veri: Organization, Person ve sayfaya göre Service, Article, FAQPage, BreadcrumbList

Her sayfanın Google başlığı ve açıklaması kendisine özeldir. WhatsApp ve sosyal medya önizlemesi ise bilinçli olarak her sayfada aynıdır (`Base.astro`).

Site adresi `astro.config.mjs` içindeki `SITE` sabitidir. `workers.dev` ya da `pages.dev` ile biten bir adres yazılırsa bütün sayfalar `noindex` olur.

## Yayına alma

GitHub'a push etmek siteyi yayınlamaz. Otomatik yayın kurulu değildir, yayın elle yapılır.

1. İlk seferde Cloudflare hesabına giriş yapın:

   ```bash
   npx wrangler@4 login
   ```

2. Derleyip yerelde kontrol edin:

   ```bash
   npm run build
   ```

3. Canlıya yükleyin:

   ```bash
   npm run deploy
   ```

4. https://www.aybarsyucel.com adresinde değişen sayfaları, bir görseli ve formu kontrol edin.
5. Yeni sayfa eklendiyse arama motorlarına bildirin:

   ```bash
   npm run indexnow
   ```

Sorun çıkarsa önceki sürüme dönmek için:

```bash
npx wrangler@4 rollback
```

`rollback` yalnızca yayındaki sürümü geri alır. Koddaki hatayı ayrıca düzeltin, yoksa sonraki yayında geri gelir.

## Cloudflare ayarları

`wrangler.jsonc` içinde `main` alanı **bilinçli olarak yoktur**. Worker kodu olmadığı için istekler doğrudan statik dosyalardan sunulur ve Worker çağrısı ücreti oluşmaz. Worker kodu eklemeyin.

Aşağıdaki ayarlar repoda değil, Cloudflare panelindedir. Site başka bir hesaba taşınırsa elle yeniden kurulmalıdır:

| Ayar | Görevi |
| --- | --- |
| Redirect Rule "Kök alan adı → www" | `aybarsyucel.com` adresini yol ve sorgu korunarak `www` adresine 301 ile yönlendirir |
| Always Use HTTPS | `http` isteklerini `https` adresine yönlendirir |
| WAF kuralı "Eski WP spam adresleri" | Eski WordPress sitesinden kalan spam adreslerini engeller |

WAF kuralının ifadesi:

```text
(http.request.uri.path eq "/" and (any(http.request.uri.args.names[*] in {"fl" "x"}) or starts_with(http.request.uri.query, "goods/")))
```

**E-posta kayıtlarına dokunmayın.** DNS'teki mail, MX, SPF, DKIM, webmail, cpanel ve ftp kayıtları "DNS only" kalmalıdır; değişirlerse alan adının e-postaları durabilir.

## İçerik ve tasarım kuralları

**Metin**

- Ziyaretçiye "siz" diye hitap edilir, metinler Aybars'ın ağzından yazılır.
- Ad her yerde "Aybars Yücel" olarak geçer, takma ad kullanılmaz.
- "Sokak" ve "street" kelimeleri kullanılmaz.
- Seramik sayfalarında "fayans" yazılmaz.
- Fiyat rakamı verilmez, yalnızca fiyatı belirleyen etkenler anlatılır.
- Başlangıç yılı 2013'tür.
- Seramik heykel, tuval tablo ve atölye sunulan hizmetlerdir; kupa yoktur.

**Tasarım**

- Koyu zemin (`#111111`), beyaz logo ve beyaz ikinci renk.
- Tek renk istisnası WhatsApp yeşilidir.
- Sayfalar telefondan geniş ekrana kadar her boyutta çalışmalıdır.

## Repoda olmayanlar

`.gitignore` ile dışarıda bırakılanlar:

- **Ham fotoğraf arşivi (yaklaşık 1,7 GB).** Sitede kullanılan işlenmiş görseller `public/img/` içindedir, derleme için arşive gerek yoktur. Bu repo arşivin yedeği değildir; ayrıca yedekleyin.
- **Google Ads anahtar kelime dökümleri** (`Keyword Stats*.csv`).
- `node_modules/`, `dist/`, `.astro/` ve `.wrangler/`: yeniden üretilebilir.

## Sorun giderme

| Belirti | Bakılacak yer |
| --- | --- |
| `npm run deploy` yetki hatası veriyor | `npx wrangler@4 login` ile doğru Cloudflare hesabına girin |
| Değişiklik canlıda görünmüyor | Push değil, `npm run deploy` yayına alır; ardından sayfayı önbelleksiz yenileyin |
| Görsel eski hâliyle görünüyor | 30 günlük önbellek; görsele yeni ad verin |
| Görsel telefonda çıkmıyor | `-640.webp` sürümü eksik olabilir |
| `npm run indexnow` dosya bulamıyor | Önce `npm run build` çalıştırın |
| Form gönderildi ama tabloda yok | Apps Script'te Yürütmeler ekranına ve dağıtım erişiminin "Herkes" olduğuna bakın |
| `_redirects` yerelde çalışmıyor | `astro dev` bu dosyayı okumaz, `wrangler dev` kullanın |

## Haklar

Görseller, eserler, metinler ve PDF'ler Aybars Yücel'e aittir; izinsiz kullanılamaz.
