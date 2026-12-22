// Sitenin tek yerden yönetilen iletişim ve takip ayarları.
// "TODO" yazan alanları yayından önce doldur.
export const SITE = {
  name: 'Aybars Yücel',
  artist: 'Aybars Yücel',
  tagline: 'Duvar ressamı & muralist',
  // Uluslararası formatta, başında + olmadan: 905321234567
  whatsapp: '905073202363',
  phoneDisplay: '+90 507 320 23 63',
  email: 'hello.aybarsyucel@gmail.com', // Aybars'ın sektör portfolyolarındaki adres
  instagram: 'https://www.instagram.com/aybarsyucel/',
  linkedin: 'https://www.linkedin.com/in/aybars-y%C3%BCcel-931644127',
  // Formspree / Web3Forms vb. uç noktası. Boş bırakılırsa form, doldurulan
  // bilgilerle WhatsApp mesajı açar — backend gerekmez.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbyQJzYs75WiZZbMI5DhU3AmkdLAaGz1AqSpuehnc46tkvY20ScGv4QqF6QQpet1xEB2yg/exec', // Google Sheets: 'Aybars Site form dolduranlar' (form-google-sheets/Code.gs)
  // GA4 ölçüm kimliği (G-XXXXXXX). Boşsa takip kodu yüklenmez.
  ga4: 'G-5HPTT1YXJ4',
  // Google Search Console doğrulama kodu (HTML etiketi yöntemi, content değeri). Boşsa etiket eklenmez.
  gsc: '',
  // Bing Webmaster Tools doğrulama kodu (msvalidate.01 content değeri). Boşsa etiket eklenmez.
  bing: '',
};

export const waLink = (text = 'Merhaba Aybars!') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
