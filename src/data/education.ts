export type Education = {
  school: string;
  program: string;
  period: string;
  details: string[];
};

export const education: Education[] = [
  {
    school: 'Mehmet Akif Ersoy Üniversitesi',
    program: 'Bilgisayar Teknolojileri ve Bilişim Sistemleri',
    period: '2019 – 2023',
    details: ['Programlama ve veritabanı', 'Ağ temelleri', 'Mobil programlama'],
  },
  {
    school: 'Pedagojik Formasyon',
    program: 'Öğretmenlik Sertifika Programı',
    period: '2023 – 2024',
    details: ['Öğretim ilke ve yöntemleri', 'Sınıf yönetimi', 'Ölçme ve değerlendirme'],
  },
];
