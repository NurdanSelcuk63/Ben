import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(ScrollTrigger);

export function initFadeUp(root: ParentNode = document): Disposable {
  const items = root.querySelectorAll<HTMLElement>('[data-anim="fade-up"]');

  const tweens = [...items].map((el) =>
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: MOTION.duration.base,
      ease: MOTION.ease.out,
      scrollTrigger: { trigger: el, start: MOTION.start },
    }),
  );

  return { destroy: () => tweens.forEach((t) => t.scrollTrigger?.kill()) };
}
