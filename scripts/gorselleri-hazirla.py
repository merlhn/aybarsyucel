"""public/img/projeler/*.jpg için WebP sürümleri (160, 480, tam) ve 1200x630 paylaşım görseli üretir.
Yeni bir fotoğraf eklendiğinde yeniden çalıştırın:  python3 scripts/gorselleri-hazirla.py
Gerekli: Pillow (pip install pillow)."""
import glob, os
from PIL import Image

KLASOR = os.path.join(os.path.dirname(__file__), '..', 'public', 'img', 'projeler')

for yol in sorted(glob.glob(os.path.join(KLASOR, '*.jpg'))):
    if yol.endswith('-og.jpg'):
        continue
    kok = yol[:-4]
    im = Image.open(yol).convert('RGB')
    im.save(f'{kok}.webp', 'WEBP', quality=80, method=6)
    for w in (160, 480):
        k = im.copy()
        k.thumbnail((w, w * 10))
        k.save(f'{kok}-{w}.webp', 'WEBP', quality=78, method=6)
    # Paylaşım görseli: 1200x630, ortadan kırpılır
    hedef = 1200 / 630
    W, H = im.size
    if W / H > hedef:
        yeni_w = int(H * hedef); kutu = ((W - yeni_w) // 2, 0, (W - yeni_w) // 2 + yeni_w, H)
    else:
        yeni_h = int(W / hedef); ust = max(0, int((H - yeni_h) * 0.4)); kutu = (0, ust, W, ust + yeni_h)
    im.crop(kutu).resize((1200, 630), Image.LANCZOS).save(f'{kok}-og.jpg', 'JPEG', quality=82, optimize=True, progressive=True)
    print(os.path.basename(yol))
