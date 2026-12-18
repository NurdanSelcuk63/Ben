import { gsap } from 'gsap';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

const HOVER_TARGETS = 'a, button, [data-cursor]';

/** Linklerde büyüyen, görsellerde "Gör" yazan özel imleç. */
export function initCursor(): Disposable {
  const cursor = document.querySelector<HTMLElement>('[data-cursor-el]');
  const label = cursor?.querySelector<HTMLElement>('[data-cursor-label]');
  if (!cursor || !label) return { destroy: () => undefined };

  document.documentElement.classList.add('has-cursor');
  const toX = gsap.quickTo(cursor, 'x', { duration: MOTION.duration.fast, ease: MOTION.ease.out });
  const toY = gsap.quickTo(cursor, 'y', { duration: MOTION.duration.fast, ease: MOTION.ease.out });

  const onMove = (e: PointerEvent): void => {
    toX(e.clientX);
    toY(e.clientY);
  };

  const onOver = (e: PointerEvent): void => {
    const target = (e.target as Element).closest<HTMLElement>(HOVER_TARGETS);
    const text = target?.dataset['cursorLabel'] ?? '';
    label.textContent = text;
    cursor.classList.toggle('is-hover', Boolean(target));
    cursor.classList.toggle('is-label', Boolean(text));
  };

  const onLeave = (): void => cursor.classList.add('is-hidden');
  const onEnter = (): void => cursor.classList.remove('is-hidden');

  window.addEventListener('pointermove', onMove);
  document.addEventListener('pointerover', onOver);
  document.documentElement.addEventListener('pointerleave', onLeave);
  document.documentElement.addEventListener('pointerenter', onEnter);

  return {
    destroy: () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
      document.documentElement.classList.remove('has-cursor');
    },
  };
}
