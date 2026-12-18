export type Project = {
  title: string;
  year: string;
  role: string;
  summary: string;
  tags: string[];
  url?: string;
  /** (görsel eklenene kadar). */
  palette: [string, string];
  image?: string;
};

export const projects: Project[] = [
  {
    title: 'Codeavour Türkiye',
    year: '2024',
    role: 'Organizasyon & Web',
    summary:
      'Uluslararası kodlama ve yapay zekâ yarışmasının Türkiye ayağı için web sitesi ve organizasyon desteği.',
    tags: ['Web', 'Organizasyon'],
    url: 'https://turkiye.codeavour.org',
    palette: ['#e10600', '#0a0a0a'],
  },
  {
    title: 'inomaker',
    year: '2023',
    role: 'Web Sitesi',
    summary: 'Robotik kodlama eğitim kurumunun tanıtım sitesi ve içerik yönetimi.',
    tags: ['WordPress', 'İçerik'],
    url: 'https://inomaker.com',
    palette: ['#f5f5f5', '#e10600'],
  },
  {
    title: 'Otopark & POS Sistemi',
    year: '2026',
    role: 'Yazılım Geliştirici · Visiosoft',
    summary:
      'Otopark giriş-çıkış yönetimi, POS paneli, REST API entegrasyonları ve Raspberry Pi kiosk kurulumu. Detaylar gizlilik nedeniyle sınırlı paylaşılmıştır.',
    tags: ['Next.js', 'REST API', 'Raspberry Pi'],
    palette: ['#7a0000', '#ff2d2d'],
  },
  {
    title: 'Blender Animasyon',
    year: '2025',
    role: '3D Modelleme & Animasyon',
    summary: 'Blender ile modellenmiş ve canlandırılmış kişisel 3D çalışmalar.',
    tags: ['Blender', '3D'],
    palette: ['#e10600', '#f5f5f5'],
  },
];
