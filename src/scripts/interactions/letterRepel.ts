import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(SplitText);

/** Dev başlıktaki harfler imleçten kaçar. */
export function initLetterRepel(): Disposable {
  const title = document.querySelector<HTMLElement>('[data-anim="repel"]');
  if (!title) return { destroy: () => undefined };

  const split = SplitText.create(title, { type: 'chars' });
  const { radius, strength } = MOTION.repel;

  const letters = split.chars.map((el) => ({
    el,
    x: gsap.quickTo(el, 'x', { duration: MOTION.duration.base, ease: MOTION.ease.out }),
    y: gsap.quickTo(el, 'y', { duration: MOTION.duration.base, ease: MOTION.ease.out }),
  }));

  const onMove = (e: PointerEvent): void => {
    letters.forEach(({ el, x, y }) => {
      const rect = el.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - e.clientX;
      const dy = rect.top + rect.height / 2 - e.clientY;
      const dist = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - dist / radius) * strength;
      x((dx / dist) * force);
      y((dy / dist) * force);
    });
  };
  const onLeave = (): void => letters.forEach(({ x, y }) => (x(0), y(0)));

  const area = title.parentElement ?? title;
  area.addEventListener('pointermove', onMove);
  area.addEventListener('pointerleave', onLeave);

  return {
    destroy: () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      split.revert();
    },
  };
}
