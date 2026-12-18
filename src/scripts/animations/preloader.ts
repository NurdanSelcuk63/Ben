import { gsap } from 'gsap';
import { MOTION } from '@/config/animation';

/** Sayaç 0→100, logo neon tabela gibi titreyerek yanar, perde açılır. Toplam ≤ 2 sn. */
export function runPreloader(onReveal: () => void): void {
  const root = document.querySelector<HTMLElement>('[data-preloader]');
  if (!root) {
    onReveal();
    return;
  }

  const counter = root.querySelector<HTMLElement>('[data-preloader-count]');
  const logo = root.querySelector<HTMLElement>('[data-preloader-logo]');
  const progress = { value: 0 };
  const { count, curtain } = MOTION.preloader;

  gsap
    .timeline({ onComplete: () => root.remove() })
    .to(progress, {
      value: 100,
      duration: count,
      ease: MOTION.ease.inOut,
      onUpdate: () => {
        if (counter) counter.textContent = String(Math.round(progress.value)).padStart(3, '0');
      },
    })
    .fromTo(
      logo,
      { filter: 'blur(16px)', scale: 0.9 },
      { filter: 'blur(0px)', scale: 1, duration: count * 0.6, ease: MOTION.ease.out },
      0.05,
    )
    .fromTo(
      logo,
      { opacity: 0 },
      { keyframes: { opacity: [0, 0.9, 0.15, 1, 0.4, 1] }, duration: count * 0.6, ease: 'none' },
      0.05,
    )
    .call(onReveal)
    .to(root, { yPercent: -100, duration: curtain, ease: MOTION.ease.expo });
}

export function skipPreloader(): void {
  document.querySelector('[data-preloader]')?.remove();
}
