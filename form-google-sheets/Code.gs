/**
 * Aybars Yücel sitesi — form talepleri Google Sheets'e.
 *
 * Kurulum (bir kez):
 * 1. Tabloyu açın → Uzantılar → Apps Script.
 * 2. Açılan editördeki her şeyi silip bu dosyanın tamamını yapıştırın, kaydedin (Ctrl/Cmd + S).
 * 3. Sağ üstte Dağıt → Yeni dağıtım → türü "Web uygulaması".
 *      Şu kullanıcı olarak yürüt: Ben
 *      Erişimi olanlar: Herkes
 *    Dağıt'a basın, Google'ın istediği izinleri verin.
 * 4. Çıkan "Web uygulaması URL'sini" (https://script.google.com/macros/s/.../exec) siteye eklenmek üzere iletin.
 *
 * Her form gönderimi "Talepler" sayfasına yeni bir satır olarak eklenir (sayfa yoksa oluşturulur).
 */

// Yeni talepte e-posta bildirimi istenirse adres yazın (ör. 'hello.aybarsyucel@gmail.com'); boşsa bildirim gitmez.
// E-posta, betiği dağıtan Google hesabından gönderilir.
const BILDIRIM_EPOSTA = '';

const SAYFA = 'Talepler';
const SUTUNLAR = ['Tarih', 'Ad soyad', 'Telefon', 'E-posta', 'Mesaj', 'Sayfa', 'Form', 'KVKK onayı', 'İletişim onayı', 'Onay zamanı'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const sheet = sayfaHazirla_();
    sheet.appendRow([
      new Date(),
      temiz_(p.ad),
      temiz_(p.telefon),
      temiz_(p.eposta),
      temiz_(p.mesaj),
      temiz_(p.sayfa),
      temiz_(p.yer),
      temiz_(p.onay_kvkk),
      temiz_(p.onay_iletisim),
      temiz_(p.onay_zamani),
    ]);
    if (BILDIRIM_EPOSTA) {
      MailApp.sendEmail(
        BILDIRIM_EPOSTA,
        'Siteden yeni talep: ' + temiz_(p.ad),
        'Ad soyad: ' + temiz_(p.ad) + '\nTelefon: ' + temiz_(p.telefon) + '\nE-posta: ' + temiz_(p.eposta) +
          (p.mesaj ? '\nMesaj: ' + temiz_(p.mesaj) : '') + '\nSayfa: ' + temiz_(p.sayfa)
      );
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Tarayıcıda URL açılınca çalıştığını gösterir.
function doGet() {
  return json_({ ok: true, mesaj: 'Form uç noktası çalışıyor.' });
}

function sayfaHazirla_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SAYFA);
  if (!sheet) sheet = ss.insertSheet(SAYFA);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SUTUNLAR);
    sheet.getRange(1, 1, 1, SUTUNLAR.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Hücreye formül olarak yorumlanabilecek girdileri (=, +, -, @ ile başlayan) düz metne çevirir; uzunluğu sınırlar.
function temiz_(v) {
  let s = String(v == null ? '' : v).slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
