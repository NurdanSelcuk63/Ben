export type SkillGroup = {
  id: 'software' | 'teaching' | 'design' | 'other';
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    id: 'software',
    label: 'Yazılım',
    items: [
      'Laravel',
      'PHP',
      'Next.js',
      'C#',
      'Python',
      'SQL',
      'HTML',
      'CSS',
      'Bootstrap',
      'WordPress',
    ],
  },
  {
    id: 'teaching',
    label: 'Eğitim',
    items: ['Robotik Kodlama', 'STEAM Atölyeleri', 'Yapay Zekâya Giriş', 'Yarışma Mentorluğu'],
  },
  { id: 'design', label: 'Tasarım', items: ['Blender', 'Illustrator', 'Photoshop', 'Canva'] },
  { id: 'other', label: 'Diğer', items: ['Ağ Temelleri', 'Mobil Programlama', 'İngilizce B1'] },
];
