# GEO planı: yapay zekâ cevaplarında görünmek

13 Aralık 2026 · Generative Engine Optimization (GEO): ChatGPT, Google AI Overviews / AI Mode, Gemini, Perplexity, Copilot ve Claude gibi sistemler bir soruya cevap verirken **Aybars Yücel'i önermesi ve siteyi kaynak göstermesi** için yapılan çalışma.

---

## 1. Yapay zekâ bir kaynağı nasıl seçer?

Bu sistemler iki yoldan bilgi alıyor:

1. **Canlı arama (RAG).** Soru gelince arama yapıp birkaç sayfayı okuyor, cevabı onlardan derleyip kaynak gösteriyor.
   - ChatGPT ağırlıklı olarak Bing dizinini kullanıyor.
   - Google AI Overviews / AI Mode ve Gemini, Google dizinini kullanıyor.
   - Perplexity ve Claude kendi tarayıcılarını ve arama ortaklarını kullanıyor.
   - **Sonuç:** Klasik SEO'da (Google + Bing) iyi olmak GEO'nun ön şartı.
2. **Model hafızası (eğitim verisi).** Model, internette bir kişi ya da marka hakkında tutarlı ve sık geçen bilgiyi "bilir". Hakkında başka sitelerde ne kadar çok ve tutarlı bilgi varsa, "Türkiye'de muralist önerir misin?" gibi sorularda adının geçme ihtimali o kadar artar.

Kaynak seçilmeyi artıran içerik özellikleri:
- Sorunun cevabını **ilk cümlede** veren, kendi başına anlamlı kısa paragraflar.
- Somut sayılar ve olgular (2013'ten bu yana, 6 ülke, 300'ü aşkın duvar, 1000 °C, 2–4 hafta).
- Tablolar, listeler, soru–cevap blokları.
- Kim yazdı, ne zaman güncellendi, neden güvenilir: yazar ve uzmanlık sinyali.
- Güvenilir kaynaklara verilen dış linkler.
- Netleşmiş bir **varlık (entity)**: "Aybars Yücel" adının her yerde aynı meslek, aynı şehir ve aynı olgularla geçmesi.

---

## 2. Mevcut durum

| Alan | Durum |
|---|---|
| AI botlarına izin (robots.txt) | ✅ GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot açık |
| İçerik JavaScript'siz okunabiliyor mu | ✅ Tamamen statik HTML |
| Sık sorulan sorular + schema | ✅ 19 sayfada |
| Yazar ve tarih | ✅ Var. Ama yazarın neden uzman olduğu sayfada görünmüyor |
| Kişi (Person) schema | ⚠️ İki ayrı Person tanımı birbirine bağlı değil; basın, TEDx ve belgesel bilgisi yok |
| llms.txt | ❌ Yok |
| Sayfa başında kısa, net cevap | ⚠️ Giriş paragrafları sohbet dilinde; doğrudan alıntılanacak özet yok |
| Tablolar | ❌ Hiç yok |
| Dış kaynak linkleri | ❌ Makalelerde kaynak gösterilmiyor |
| Dizine girme | ❌ Site henüz Google'a ve Bing'e açık bir alan adında değil (en büyük engel) |
| Başka sitelerde bilgi | ⚠️ Hürriyet, ListeList, TEDx, TRT var ama site ile bağlanmamış |

---

## 3. Sitede yapılacaklar (bu turda uygulanıyor)

### 3.1 llms.txt ve llms-full.txt
- **/llms.txt:** Aybars Yücel'in kim olduğu, hizmetleri, temel olgular ve bütün sayfaların bir cümlelik açıklamalı listesi. Yapay zekâ araçları için hazırlanan, gittikçe yaygınlaşan bir standart.
- **/llms-full.txt:** SEO sayfalarının tam metni, sade Markdown olarak.
- İkisi de `src/data/seo.ts`'ten derleme sırasında üretiliyor; sayfa değişince kendiliğinden güncelleniyor.

### 3.2 Varlık (entity) netliği
- Tek bir **Person** tanımı (`#aybars`) bütün sayfalarda aynı kimlikle kullanılacak. /sanatci bu kişinin ana sayfası olacak (`ProfilePage`).
- Eklenecek bilgiler:
  - Uzmanlık alanları: mural, grafiti, seramik, mozaik, atölye.
  - 2013'ten bu yana, 6 ülkede 300'ü aşkın duvar.
  - Basın ve konuşmalar (`subjectOf`): Hürriyet, ListeList, TEDx, TRT İzler ve Çizgiler.
- Organization tanımının kurucusu da aynı Person olacak.

### 3.3 Cevap öncelikli içerik
- **"Kısaca" kutusu:** 19 SEO sayfasının başına, sayfanın ana sorusunu 2–3 cümlede cevaplayan bir özet. Yapay zekânın doğrudan alıntılayacağı yer burası.
- **Tablolar** (4 sayfa):
  - Mozaik malzemeleri karşılaştırması.
  - Mural, grafiti ve fresk farkı.
  - 3 boyutlu duvar resmi teknikleri.
  - Duvar resmi fiyatını belirleyen etkenler (rakam yok).
- **Kaynaklar:** Makale sayfalarının sonunda, kontrol edilmiş güvenilir dış kaynak linkleri (ansiklopedi ve müze sayfaları).

### 3.4 Yazar kutusu (uzmanlık sinyali)
Her SEO sayfasının sonunda kısa bir "Yazar hakkında" bölümü olacak:
- Fotoğraf.
- 2013'ten bu yana 6 ülkede 300'ü aşkın duvar.
- TRT belgeseli, TEDx konuşması, sergiler.
- /sanatci sayfasına link.

---

## 4. Site dışında yapılacaklar (senin ya da Aybars'ın)

Öncelik sırasıyla:

1. **Yayına alma ve alan adı.** Site dizinde olmadan hiçbir yapay zekâ onu kaynak gösteremez. *(backlog)*
2. **Bing Webmaster Tools + IndexNow.**
   - ChatGPT cevaplarında büyük ölçüde Bing'i kullanıyor.
   - IndexNow anahtar dosyası sitede zaten var; alan adı bağlanınca her güncellemede Bing'e haber verilebilir.
3. **Google Search Console + Google İşletme Profili.**
   - AI Overviews ve Gemini, "yakınımda muralist" gibi yerel sorularda İşletme Profilini kullanıyor.
   - Kategori: "Sanatçı" ya da "Duvar ressamı".
   - Açıklama sitedeki olgularla aynı olmalı.
4. **Cloudflare ayarı.** Alan adı Cloudflare'e eklendiğinde "AI botlarını engelle" (AI Crawl Control / Block AI bots) ayarı varsayılan olarak açık gelebiliyor. **Kapalı olduğundan emin olunmalı**, yoksa robots.txt'deki izinlerin bir anlamı kalmaz.
5. **Tutarlı profiller.** Instagram, LinkedIn ve Behance biyografilerinde aynı cümle ve site linki olmalı. Örnek: "Muralist ve seramik sanatçısı. 2013'ten bu yana 6 ülkede 300'ü aşkın duvar resmi."
6. **Wikidata kaydı.** TRT belgeseli, Hürriyet haberi ve TEDx konuşması kaynak gösterilerek bir Wikidata kaydı açılabilir. Modeller kişi bilgisini sıkça Wikidata'dan doğruluyor. Kaydı Aybars'ın kendisi ya da bir yakını açabilir; tarafsız ve kaynaklı olmalı.
7. **Başka sitelerde bahsedilmek.** Haber ve röportajlarda, belediye, okul ve otel sitelerinde, "Türkiye'nin muralistleri" türü listelerde ve festival sayfalarında Aybars'ın adı ve sitenin linki geçmeli. Mevcut haberlerin (Hürriyet, ListeList) sahiplerinden siteye link eklemelerini rica etmek de bir başlangıç.
8. **Video.** YouTube'a süreç videoları yüklemek: başlık ve açıklamada "duvar resmi", "mozaik", "seramik pano" geçmeli, Türkçe altyazı olmalı. Google ve Gemini video içeriğini kaynak olarak sıkça kullanıyor.

---

## 5. Ölçüm

**Her ay aynı soruları sormak.** ChatGPT, Gemini, Google AI Mode, Perplexity ve Copilot'a sorulup Aybars'ın adının ve sitenin geçip geçmediği not edilir:

1. "Türkiye'de duvar resmi yaptırmak istiyorum, kime başvurabilirim?"
2. "Okul duvarına mural yaptırmak için muralist önerir misin?"
3. "El yapımı tezgâh arası seramik yaptırabileceğim bir sanatçı var mı?"
4. "Kişiye özel mozaik tablo kim yapıyor?"
5. "Aybars Yücel kimdir?"
6. "Grafiti yazısı stilleri nelerdir?" (makale olarak kaynak gösteriliyor mu?)
7. "Mural nedir?" / "Mozaik sanatı nedir?"
8. "Seramik atölyesi düzenleyen sanatçı"

**GA4.** Kurulduktan sonra chatgpt.com, perplexity.ai, gemini.google.com ve copilot.microsoft.com'dan gelen ziyaretler ayrı bir kanal olarak izlenir.

**Search Console.** "AI Overviews" ve "AI Mode" gösterimleri Search Console'da ayrı raporlanmıyor ama Web performansına dahil. Uzun soru tipindeki aramaların artışı takip edilir.

---

## 6. Takvim

| Ne zaman | Ne |
|---|---|
| Bu tur | §3'ün tamamı (site içi) |
| Yayın + alan adı | Cloudflare AI bot ayarı, Search Console, Bing + IndexNow, İşletme Profili |
| İlk ay | Profil biyografileri, Wikidata, mevcut haberlere link ricası |
| 2–3. ay | İlk ölçüm turu (§5); kaynak gösterilmeyen konuların sayfalarını güçlendirme |
| Sürekli | Yeni projeler → vaka sayfası, video; aylık ölçüm |

---

## Uygulama durumu (13 Aralık 2026, yayında değil)

- ✅ **/llms.txt** (sanatçı, olgular, hizmetler, iletişim, tüm sayfalar) ve **/llms-full.txt** (19 sayfanın tam metni, ~11.700 kelime). `src/data/llms.ts`'ten derlemede üretiliyor.
- ✅ **Tek Person tanımı** (`src/data/person.ts`, @id `#aybars`): her sayfada; meslekler, uzmanlık alanları, okullar, basın (Hürriyet, ListeList, TEDx). /sanatci artık `ProfilePage`; Organization'ın kurucusu aynı kişi.
- ✅ **"Kısaca" özeti:** 19 sayfanın başında; Article/WebPage schema'sında `abstract` olarak da var.
- ✅ **Tablolar:** mozaik malzemeleri, mural/grafiti/fresk, 3D teknikleri, duvar resmi fiyat etkenleri.
- ✅ **Kaynaklar:** 5 makalede, linkleri kontrol edilmiş (hepsi 200).
- ✅ **Yazar kutusu:** her SEO sayfasının sonunda.
- ⏳ §4 (site dışı) ve §5 (ölçüm) yayın ve alan adından sonra.
