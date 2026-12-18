export type SocialLink = { label: string; href: string };

export type Profile = {
  firstName: string;
  lastName: string;
  title: string;
  roles: string[];
  summary: string;
  story: string;
  location: string;
  email: string;
  /** Boş bırakılırsa sitede gösterilmez. */
  phone: string;
  cvUrl: string;
  /** Boş bırakılırsa baş harflerden oluşan bir kart gösterilir. */
  photo: string;
  /** Görselin ekran okuyucular için açıklaması. */
  photoAlt: string;
  socials: SocialLink[];
};

export const profile: Profile = {
  firstName: 'Nurdan',
  lastName: 'Selçuk',
  title: 'Yazılım Geliştirici · STEAM & Robotik Kodlama Öğretmeni',
  roles: ['Yazılım Geliştirici', 'STEAM Öğretmeni', 'Robotik Kodlama'],
  summary: 'Web uygulamaları geliştiriyor, çocuklara kodlamayı ve robotiği öğretiyorum.',
  story:
    'Bilgisayar teknolojileri okurken iki şeyi sevdiğimi fark ettim: bir şeyi sıfırdan kodlayıp çalıştırmayı ve bunu başkasına öğretmeyi. Bugün bir yanda Laravel ve Next.js ile gerçek işletmelerin kullandığı sistemler geliştiriyorum, diğer yanda özel yetenekli çocuklarla robotlar tasarlıyor, yarışmalara hazırlanıyoruz. Kod yazarken öğretmen gibi açık, öğretirken geliştirici gibi meraklı kalmaya çalışıyorum.',
  location: 'İstanbul',
  email: 'nurdan.selcuk@icloud.com',
  phone: '0501 135 63 19',
  cvUrl: '/cv/nurdan-selcuk-cv.pdf',
  photo: '', // ör. '/images/nurdan.webp'
  photoAlt: '',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nurdan-sel%C3%A7uk/' },
    { label: 'GitHub', href: 'https://github.com/NurdanSelcuk63' },
  ],
};
