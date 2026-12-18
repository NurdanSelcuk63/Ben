# Nurdan Selçuk — Kişisel CV Sitesi

Tek sayfalık, animasyonlu kişisel CV sitesi. **Astro + TypeScript + GSAP + Three.js**.

## Kurulum

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # tip kontrolü + üretim çıktısı (dist/)
npm run lint      # ESLint
npm run format    # Prettier
```

## İçeriği güncellemek

Tüm metinler `src/data/` içinde. CV değişince **sadece bu dosyalara** dokun:

| Dosya           | İçerik                                                    |
| --------------- | --------------------------------------------------------- |
| `profile.ts`    | Ad, unvan, özet, hikâye, e-posta, telefon, sosyal linkler |
| `experience.ts` | Deneyimler (`track: 'software' \| 'teaching'`)            |
| `education.ts`  | Eğitim                                                    |
| `skills.ts`     | Gruplu yetenekler                                         |
| `projects.ts`   | Projeler (`image` eklenirse görsel kullanılır)            |
| `awards.ts`     | Ödüller ve sertifikalar                                   |

Diğer dosyalar:

- `public/cv/nurdan-selcuk-cv.pdf`: CV İndir butonunun açtığı PDF
- `public/og-image.jpg`: Link paylaşılınca çıkan görsel (1200×630)
- `public/images/`: Fotoğraf ve proje görselleri

## Odaklı linkler

- `/?odak=yazilim`: Yolculuk bölümü yazılım deneyimleriyle açılır
- `/?odak=egitim`: Eğitim/öğretmenlik deneyimleriyle açılır

## Mimari

```
src/
├── data/          içerik (tipli)
├── config/        animasyon süreleri, easing, WebGL/fizik ayarları
├── components/    ui/ · layout/ · sections/
├── scripts/
│   ├── app.ts     tek giriş noktası
│   ├── core/      Lenis, tema geçişi, reduced-motion
│   ├── animations/ preloader, scramble, word-fill, yatay kaydırma, 3D tünel, yetenek şeritleri…
│   ├── interactions/ imleç, magnetic, proje detayı (Flip), easter egg…
│   └── webgl/     Three.js renderer + GLSL parçacık sahnesi (tembel yüklenir)
└── styles/        SCSS token'ları ve temalar
```

Kurallar:

- Davranış `data-*` ile bağlanır (`data-anim="split"`), stil class'ları BEM.
- Her modül `{ destroy() }` döndürür.
- `prefers-reduced-motion` açıksa animasyon yok, içerik JS kapalıyken de görünür.

## Performans

- Ana JS paketi: GSAP + Lenis + etkileşimler, gzip ile ~80 KB.
- Three.js (~130 KB gz) yalnızca hero ekrana yaklaşınca yüklenir. Görünmezken çizim durur, piksel oranı 1.5 ile sınırlı.
- Yetenek şeritleri ve ödül tüneli saf CSS 3D + GSAP: ek kütüphane yok.
- Film greni ve fotoğraf dalgası WebGL değil, SVG filtresi (çok ucuz).

## Yayın (Vercel)

1. Kodu GitHub'a gönder.
2. vercel.com → **Add New Project** → repoyu seç. Astro otomatik algılanır, ayar gerekmez.
3. Alan adı alınca `astro.config.mjs` içindeki `site` değerini güncelle.

## Easter egg

Konami kodu (↑↑↓↓←→←→BA) ya da logoya 5 kez tıkla.
