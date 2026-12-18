import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Disposable } from './types';

/** Bölüm ortaya geldiğinde body temasını değiştirir (siyah → kırmızı → beyaz). */
export function initThemeSwitch(): Disposable {
  const sections = document.querySelectorAll<HTMLElement>('[data-theme]');
  document.documentElement.classList.add('theme-js');

  const triggers = [...sections].map((section) => {
    const apply = (): void => {
      document.body.dataset['theme'] = section.dataset['theme'] ?? 'dark';
    };
    return ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: apply,
      onEnterBack: apply,
    });
  });

  return { destroy: () => triggers.forEach((t) => t.kill()) };
}
