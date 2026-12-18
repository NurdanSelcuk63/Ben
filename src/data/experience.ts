export type Track = 'software' | 'teaching';

export type Experience = {
  period: string;
  role: string;
  company: string;
  summary: string;
  tags: string[];
  track: Track;
  current?: boolean;
};

export const experience: Experience[] = [
  {
    period: '2026 – Günümüz',
    role: 'STEAM Öğretmeni',
    company: 'Üsküdar Çocuk Üniversitesi',
    summary: 'Özel yetenekli 6–7. sınıf öğrencilerine STEAM ve robotik atölyeleri.',
    tags: ['STEAM', 'Robotik', 'Özel Yetenek'],
    track: 'teaching',
    current: true,
  },
  {
    period: '2026',
    role: 'Yazılım Geliştirici',
    company: 'Visiosoft Teknoloji',
    summary:
      'Otopark sistemi ve POS paneli geliştirme, REST API entegrasyonları, Raspberry Pi kiosk kurulumu.',
    tags: ['Next.js', 'REST API', 'Raspberry Pi'],
    track: 'software',
  },
  {
    period: '2025 – 2026',
    role: 'Laravel Geliştirici',
    company: 'Egeline Bilgi Güvenliği',
    summary: 'Laravel tabanlı web uygulamalarının geliştirilmesi ve bakımı.',
    tags: ['Laravel', 'PHP', 'SQL'],
    track: 'software',
  },
  {
    period: '2023 – 2025',
    role: 'Robotik Kodlama Öğretmeni',
    company: 'inomaker',
    summary:
      'Python, C# ve yapay zekâya giriş dersleri; Codeavour organizasyon ekibi; inomaker.com web sitesi.',
    tags: ['Python', 'C#', 'Yapay Zekâ'],
    track: 'teaching',
  },
  {
    period: '2022 – 2023',
    role: 'Stajyer',
    company: 'Nisan Ajans',
    summary: 'Canva ile sosyal medya içerikleri, WordPress site yönetimi.',
    tags: ['WordPress', 'Canva'],
    track: 'software',
  },
  {
    period: '2023',
    role: 'Öğretmenlik Stajı',
    company: 'Gölhisar Aliya İzzetbegoviç MTAL',
    summary: 'Bilişim teknolojileri alanında ders anlatımı ve sınıf deneyimi.',
    tags: ['Pedagoji', 'Bilişim'],
    track: 'teaching',
  },
];
