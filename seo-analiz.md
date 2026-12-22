# SEO analizi: teknik + içerik

Tarih: 13 Aralık 2026. Kapsam: derlenmiş site (19 sayfa) + canlı sunucu davranışı + `seo-strateji.md`'deki kelime verisi.

Site şu an `workers.dev` adresinde, bu yüzden her sayfa bilinçli olarak `noindex`. Aşağıdaki bulgular alan adı bağlandığında Google'ın göreceği durumu değerlendiriyor.

---

## Özet puan

| Alan | Durum | Not |
|---|---|---|
| Taranabilirlik (robots, sitemap, canonical, 404) | 🟢 İyi | Küçük düzeltmeler var |
| Sayfa sinyalleri (title, açıklama, H1) | 🟡 Orta | Dönüşüm sayfalarında başlıklar aynı; bazı başlıklar uzun |
| Kelime eşleşmesi | 🔴 Zayıf noktalar var | "graffiti / graffitici" (16.200/ay) hiç geçmiyor |
| Performans (Core Web Vitals) | 🟡 Orta | Görsel boyutu yok (CLS), harici font, ağır birkaç görsel |
| Yapılandırılmış veri | 🟡 Orta | Var ve geçerli; makalelerde tarih/yazar eksik |
| İçerik derinliği ve güven (E-E-A-T) | 🟡 Orta | Sayfalar kısa, görseller tekrar ediyor, proje / vaka sayfası yok |
| Dış sinyaller | ⚪ Yok | Henüz başlamadı (backlog) |

---

## 1. Kritik bulgular

### 1.1 "graffiti" ve "graffitici" hiçbir sayfada geçmiyor
- **Bulgu:** Kelime verisinde en büyük iki düşük rekabetli kelime "graffiti" (8.100) ve "graffitici" (8.100). Sitede yalnızca "grafiti" yazımı var.
  - /grafiti sayfası: "grafiti" 25 kez, "graffiti" 0, "graffitici" 0.
- **Etki:** Google iki yazımı kısmen eşleştiriyor ama başlıkta ve metinde geçmeyen yazımda sıralama şansı düşük. Bu iki kelime, tüm duvar grubunun hacminin üçte biri.
- **Öneri:**
  - /grafiti sayfasının title ve H1'ine iki yazımı da koymak: "Grafiti (Graffiti) Yaptırma — Grafitici …".
  - Metinde "graffiti" ve "graffitici" kelimelerini doğal biçimde 2–3 kez geçirmek.
  - Görsel alt metinlerinden birkaçında "graffiti" yazımını kullanmak.

### 1.2 Dönüşüm sayfalarının 6'sı aynı başlık ve açıklamayı taşıyor
- **Bulgu:** /, /mural, /eserler, /sanatci, /iletisim ve 404 sayfalarının hepsinde aynı başlık ve açıklama var:
  - title: "Aybars Yücel — Muralist"
  - açıklama: "Geçmiş projelerimi…"
  - /mural'ın görünür metninde "duvar resmi" ifadesi **hiç** geçmiyor; H1 "Duvarınızı farklı tasarımlarla…".
- **Etki:**
  - Google bunları "yinelenen başlık" olarak işaretler.
  - Sitenin en çok link alan iki sayfası (/mural, /eserler) Google'a konusunu söylemiyor.
  - Google sonuç sayfasında başlığı kendisi yazabilir.
- **Öneri:** Görünüm ve WhatsApp önizlemesi aynen kalsın, yalnızca `<title>` ve meta açıklama ayrılsın. Örnek:
  - /mural → "Grafiti ve Duvar Resmi — Mural Çalışmaları | Aybars Yücel"
  - /eserler → "Özel Üretim Seramik Pano ve Mozaik | Aybars Yücel"
  - /sanatci → "Aybars Yücel — Muralist ve Seramik Sanatçısı"
  - /iletisim → "İletişim — Aybars Yücel"
- **Karar sende:** Daha önce "her sayfada aynı görünsün" demiştin. Bu değişiklik WhatsApp önizlemesine dokunmuyor.

### 1.3 Eski PDF'ler dizine açık
- **Bulgu:** /indir altındaki 3 PDF (CV, portfolyo, mural portfolyo) herkese açık ve `noindex` başlığı yok.
- **Etki:** PDF'lerde eski telefon (0554), "devak" ve "sokak" geçiyor. Google bu PDF'leri ayrı sonuç olarak gösterebilir.
- **Öneri:** `_headers` dosyasına `/indir/*  X-Robots-Tag: noindex` eklemek. İndirme bağlantıları çalışmaya devam eder.

---

## 2. Önemli bulgular

### 2.1 Kelime boşlukları (sayfa bazında)

| Sayfa | Eksik kelime (aylık arama) | Bugün |
|---|---|---|
| /duvar-resmi | duvar boyama sanatı (390), duvar ressamı (110) | 0 / 0 |
| /seramik-pano | dekoratif seramik (170), seramik sanatçısı (170) | 0 / 0 |
| /mozaik-pano | mozaik duvar kaplama (170), mozaik duvar (90) | 0 / 0 |
| /mozaik-tablo | taş mozaik tablo (320), cam mozaik tablo (140) | Kelimeler ayrı geçiyor, ifade olarak 0 |
| /seramik-sanati | seramik sanatçısı (170) | 0 |
| /mural | duvar resmi (4.400) | Görünür metinde 0 |

**Öneri:** Her ifadeyi ilgili sayfada bir H2'ye ya da ilk paragrafa doğal biçimde yerleştirmek.

### 2.2 Başlık ve açıklama uzunlukları
- 14 SEO sayfasının 10'unda title 64–77 karakter. Google ~60 karakterden sonra keser, sondaki "| Aybars Yücel" görünmez.
- 3 açıklama 160 karakteri aşıyor:
  - mozaik-tablo-fiyatlari: 170
  - grafiti: 165
  - duvar-resmi-fiyatlari: 164
- **Öneri:** Title'ları 55–60 karaktere indirmek. Ana kelime zaten başta, sadece sondaki ek kısalır.

### 2.3 Görsellerde genişlik/yükseklik yok (CLS)
- **Bulgu:** 92 görselin hiçbirinde `width`/`height` yok.
- **Etki:** Sayfa yüklenirken içerik zıplar; bu, Core Web Vitals'taki CLS puanını düşürür. Mobil sıralamada etkili.
- **Öneri:** Derleme sırasında görsel ölçülerini okuyup `width`/`height` yazmak. Görünüm değişmez.

### 2.4 Font dışarıdan yükleniyor
- **Bulgu:** Inter fontu Google Fonts'tan geliyor. Bu iki ayrı sunucuya bağlantı ve sayfa çizimini bekleten bir CSS demek.
- **Öneri:** Fontu siteye gömmek (yalnızca Latin + Türkçe karakterler, woff2). Mobil açılışta (LCP) belirgin kazanç sağlar.

### 2.5 Ağır görseller
- **Bulgu:** Ortalama görsel boyutu 140 KB. En ağırları:
  - ankara-bina-cephesi-mural: 512 KB (/mural'ın ilk slaytı, yani LCP görseli)
  - 3 karo görseli: 384'er KB
- **Öneri:** Kaliteyi koruyarak bu görselleri 200 KB altına sıkıştırmak. İlk ekrandaki görsel için `preload` eklemek.

### 2.6 Makalelerde tarih ve yazar yok
- **Bulgu:** /mural-nedir, /mozaik-sanati, /seramik-sanati ve iki fiyat sayfası `Article` şemasıyla işaretli. Ama `datePublished`/`dateModified` yok ve sayfada görünür bir yazar satırı yok.
- **Etki:** Google bilgi içeriklerinde "kim yazdı, ne zaman" sinyalini önemsiyor (E-E-A-T).
- **Öneri:**
  - Sayfaya küçük bir satır eklemek: "Aybars Yücel · Muralist · Güncelleme: Aralık 2026". Satır /sanatci'ya linklensin.
  - Aynı tarihleri şemaya da eklemek.

### 2.7 Yapılandırılmış veri ayarları
- `Organization` → `areaServed: "Worldwide"`. Hedef kitle Türkiye; "Türkiye" + "Worldwide" birlikte verilmeli.
- `Person` (Aybars) `sameAs` alanında yalnızca Instagram var. Basın haberleri, Behance ve varsa Wikipedia veya kurum sayfaları eklenebilir.
- SEO sayfalarındaki breadcrumb, seramik ve mozaik için aynı adrese (/eserler) çıkıyor; `#seramik` parçasını Google yok sayıyor. Küçük bir sorun, zarar vermez.

### 2.8 Sitemap'te tarih bilgisi her derlemede sıfırlanıyor
- **Bulgu:** Tüm sayfaların `lastmod` değeri derleme anı. Her yayında 19 sayfa "değişti" görünüyor.
- **Etki:** Google bu alana güvenmeyi bırakır.
- **Öneri:** `lastmod`'u kaldırmak ya da sayfanın gerçek güncelleme tarihini yazmak.

---

## 3. İçerik ve güven

### 3.1 Sayfalar kısa
- **Bulgu:** SEO sayfaları 400–600 kelime. Bilgi sayfalarının rakipleri çok daha uzun:
  - "mozaik" (18.100/ay) ve "mural" (3.600/ay) aramalarında Vikipedi ve 1.500+ kelimelik içerikler var.
- **Öneri:**
  - Önce /mozaik-sanati ve /mural-nedir sayfalarını 1.200–1.500 kelimeye çıkarmak. Ünlü örnekler, terimler sözlüğü, süreç fotoğrafları eklenebilir.
  - Hizmet sayfaları 600–800 kelimede yeterli.

### 3.2 Görseller sayfalar arasında tekrar ediyor
- **Bulgu:** Aynı fotoğraflar, aynı alt metinle birden çok sayfada kullanılıyor:
  - COFFEE mozaik panosu: 6 sayfada
  - Pizza fırını ve çiçekli sütun: 5'er sayfada
  - Toplam 6 mozaik fotoğrafı var.
- **Etki:** Google Görseller her fotoğrafı tek bir sayfaya bağlar; diğer sayfalar görsel aramadan pay alamaz. Ziyaretçi de aynı fotoğrafları tekrar tekrar görür.
- **Öneri:**
  - En büyük içerik açığı mozaik fotoğrafı. Süreç fotoğrafları (kesim, dizim, derz), detay çekimleri ve önce/sonra kareleri gerekiyor.
  - Bu fotoğraflar gelene kadar her görselin alt metnini sayfaya göre farklılaştırmak.

### 3.3 Proje / vaka sayfası yok
- **Bulgu:** "İzmir Fen Lisesi okul duvar resmi", "Chi Otel Ayvalık mural" gibi gerçek işler yalnızca galeride bir başlıkla duruyor.
- **Öneri:** En güçlü 6–8 iş için ayrı vaka sayfası açmak. İçerik: ihtiyaç, tasarım, süre, ölçü, önce/sonra, varsa müşteri yorumu.
  - Bu sayfalar şehir + mekân aramalarında (ör. "eskişehir okul duvar resmi") doğal trafik getirir.
  - Aynı zamanda en güçlü güven sinyalidir.

### 3.4 Fiyat sayfalarında rakam yok
- **Bulgu:** "duvar resmi fiyatları" ve "mozaik tablo fiyatları" arayan kişi bir aralık görmeyi bekliyor. Sayfalarda yalnızca etkenler var.
- **Risk:** Ziyaretçi sayfadan hızlı çıkabilir. Google'ın "bu sayfa soruyu cevaplamıyor" yorumu sıralamayı zamanla düşürebilir.
- **Karar:** Rakam vermeme kararı senin. İstersen ileride "küçük / orta / büyük iş" gibi kaba bir aralık eklenebilir.

### 3.5 Tekrarlanan SSS
- "Fiyat teklifi almak ücretli mi?" iki fiyat sayfasında birebir aynı. Küçük bir sorun; ikinci sayfada farklı sorulmalı.

---

## 4. İyi durumda olanlar

- Tek H1 her sayfada; H2 yapısı mantıklı.
- `lang="tr"`, `og:locale` ve canonical doğru. Canonical'lar `.html` uzantısız.
- `/sayfa.html` ve `/sayfa/` adresleri uzantısız adrese yönleniyor, kopya sayfa oluşmuyor.
  - Not: Cloudflare 307 (geçici) yönlendirme kullanıyor. Canonical sayesinde sorun değil.
- 404 sayfası gerçekten 404 dönüyor ve `noindex`.
- Brotli sıkıştırma açık; `_astro` dosyaları 1 yıl, görseller 30 gün önbellekte.
- Tüm görseller WebP, `srcset` ile mobilde 640px sürüm yükleniyor. İlk ekran dışındakiler `lazy`.
- İçerik sunucuda üretiliyor (statik HTML); JavaScript olmadan da okunuyor.
- Sitemap 19 sayfayı içeriyor; görsel sitemap altyapısı hazır ve alan adı gelince dolacak.
- robots.txt arama ve yapay zekâ botlarına açık.
- Hizmet sayfalarında `Service` + `FAQPage` + `BreadcrumbList` şeması geçerli.
- Her SEO sayfası 24 iç linkle bağlı; yetim sayfa yok.

---

## 5. Önerilen iş listesi

| # | İş | Etki | Efor | Karar gerekir mi? |
|---|---|---|---|---|
| 1 | /grafiti'ye "graffiti / graffitici" yazımları | Yüksek | Düşük | Hayır |
| 2 | PDF'lere `noindex` | Yüksek | Çok düşük | Hayır |
| 3 | Dönüşüm sayfalarına ayrı `<title>` + açıklama | Yüksek | Düşük | **Evet** |
| 4 | Kelime boşluklarını doldur (§2.1) | Orta | Düşük | Hayır |
| 5 | Title/açıklamaları kısalt | Orta | Düşük | Hayır |
| 6 | Görsellere `width`/`height` | Orta | Düşük | Hayır |
| 7 | Fontu siteye göm | Orta | Düşük | Hayır |
| 8 | Ağır görselleri sıkıştır + LCP preload | Orta | Düşük | Hayır |
| 9 | Makalelere yazar/tarih satırı + şema | Orta | Düşük | Hayır |
| 10 | Şema düzeltmeleri, sitemap `lastmod` | Düşük | Düşük | Hayır |
| 11 | Görsel alt metinlerini sayfaya göre farklılaştır | Düşük–Orta | Düşük | Hayır |
| 12 | /mozaik-sanati ve /mural-nedir'i 1.200+ kelimeye çıkar | Orta | Orta | Hayır |
| 13 | 6–8 proje / vaka sayfası | Yüksek | Orta | Proje bilgisi gerekir |
| 14 | Yeni mozaik fotoğrafları | Yüksek | — | Aybars'tan |

---

## Uygulama durumu (13 Aralık 2026)

**Yapılanlar:** 1, 2, 3, 4, 5, 6, 7, 8 (kısmen), 9, 10, 11, 12 (kısmen)

**Ayrıntılar:**
- Yazar ve tarih satırı 14 SEO sayfasının hepsinde. Şemada `datePublished` / `dateModified` ve yazar (Aybars Yücel → /sanatci) var. Tarih `src/data/seo.ts` → `SEO_PUBLISHED`; bir sayfa güncellenince o sayfaya `updated` yazılır.
- Dönüşüm sayfalarının Google başlığı ve açıklaması ayrıldı; paylaşım (WhatsApp) önizlemesi aynı.
- Görsel sıkıştırma: 3 karo görseli %15–20 küçüldü. Diğer ağır görsellerde kalite düşürmeden anlamlı kazanç çıkmadı. Orijinaller scratchpad'de yedekli.
- /mozaik-sanati ve /mural-nedir genişletildi: ünlü örnekler, sözlük, bakım, duvar hazırlığı, tasarım. Yaklaşık 850–900 kelime oldu.

**Kalanlar:**
- 13: proje / vaka sayfaları. Her proje için bilgi gerekiyor: ihtiyaç, süre, ölçü, önce/sonra fotoğrafı.
- 14: yeni mozaik fotoğrafları (Aybars'tan).
