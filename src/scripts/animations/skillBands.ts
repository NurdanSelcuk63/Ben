import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(ScrollTrigger);

/** Yetenek şeritleri kaydırmayla zıt yönlere akar. Bir kopya = izin 1/4'ü. */
export function initSkillBands(): Disposable {
  const tracks = document.querySelectorAll<HTMLElement>('[data-band]');

  const tweens = [...tracks].map((track) => {
    const toRight = track.dataset['band'] === 'right';
    return gsap.fromTo(
      track,
      { xPercent: toRight ? -25 : 0 },
      {
        xPercent: toRight ? 0 : -25,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      },
    );
  });

  return { destroy: () => tweens.forEach((t) => (t.scrollTrigger?.kill(), t.kill())) };
}
