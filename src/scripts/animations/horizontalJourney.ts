import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(ScrollTrigger);

/** Bölüm sabitlenir, aşağı kaydırdıkça kartlar yana akar. Sadece masaüstünde. */
export function initHorizontalJourney(): Disposable {
  const viewport = document.querySelector<HTMLElement>('[data-journey]');
  const track = document.querySelector<HTMLElement>('[data-journey-track]');
  const bar = document.querySelector<HTMLElement>('[data-journey-progress]');
  if (!viewport || !track) return { destroy: () => undefined };

  const mm = gsap.matchMedia();

  mm.add('(min-width: 769px)', () => {
    const distance = (): number => Math.max(0, track.scrollWidth - viewport.clientWidth);

    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: viewport.closest('section') ?? viewport,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
        },
      },
    });
  });

  return { destroy: () => mm.revert() };
}
