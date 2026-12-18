import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(ScrollTrigger);

/** Eğitim kartları 3D olarak dönerek sahneye girer. */
export function initCards3d(): Disposable {
  const cards = document.querySelectorAll<HTMLElement>('[data-anim="card-3d"]');
  const first = cards[0];
  if (!first) return { destroy: () => undefined };

  const tween = gsap.from(cards, {
    rotateY: -100,
    rotateX: 20,
    opacity: 0,
    transformPerspective: 1200,
    duration: MOTION.duration.slow,
    ease: MOTION.ease.out,
    stagger: MOTION.stagger.items * 2,
    scrollTrigger: { trigger: first, start: MOTION.start },
  });

  return { destroy: () => tween.scrollTrigger?.kill() };
}
