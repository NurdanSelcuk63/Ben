import { gsap } from 'gsap';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

/** [data-magnetic] öğeleri imlece doğru çekilir. */
export function initMagnetic(root: ParentNode = document): Disposable {
  const items = root.querySelectorAll<HTMLElement>('[data-magnetic]');
  const { strength, duration } = MOTION.magnetic;

  const cleanups = [...items].map((el) => {
    const toX = gsap.quickTo(el, 'x', { duration, ease: MOTION.ease.out });
    const toY = gsap.quickTo(el, 'y', { duration, ease: MOTION.ease.out });

    const onMove = (e: PointerEvent): void => {
      const rect = el.getBoundingClientRect();
      toX((e.clientX - rect.left - rect.width / 2) * strength);
      toY((e.clientY - rect.top - rect.height / 2) * strength);
    };
    const onLeave = (): void => {
      gsap.to(el, { x: 0, y: 0, duration, ease: MOTION.ease.elastic });
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  });

  return { destroy: () => cleanups.forEach((fn) => fn()) };
}
