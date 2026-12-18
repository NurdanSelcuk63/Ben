import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(ScrollTrigger);

/** Ödül sayaçları bölüme gelince 0'dan sayar. */
export function initAwards(): Disposable {
  const counters = document.querySelectorAll<HTMLElement>('[data-count]');
  const cleanups: Array<() => void> = [];

  counters.forEach((el) => {
    const target = Number(el.dataset['count']);
    const state = { value: 0 };
    const tween = gsap.to(state, {
      value: target,
      duration: MOTION.duration.slow * 1.5,
      ease: MOTION.ease.out,
      onUpdate: () => (el.textContent = String(Math.round(state.value))),
      scrollTrigger: { trigger: el, start: MOTION.start },
    });
    cleanups.push(() => tween.scrollTrigger?.kill());
  });

  return { destroy: () => cleanups.forEach((fn) => fn()) };
}
