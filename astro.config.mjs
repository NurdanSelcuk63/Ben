// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Alan adını aldığında burayı güncelle (Open Graph linkleri için gerekli).
  site: 'https://ben-five-omega.vercel.app',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  // Three.js ayrı ve tembel yüklenen bir parça; uyarı eşiğini ona göre ayarla.
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
