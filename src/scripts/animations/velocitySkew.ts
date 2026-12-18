import { gsap } from 'gsap';
import type Lenis from 'lenis';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

/** Kaydırma hızına göre öğeleri hafifçe eğer. */
export function initVelocitySkew(lenis: Lenis, root: ParentNode = document): Disposable {
  const items = root.querySelectorAll<HTMLElement>('[data-anim="skew"]');
  if (!items.length) return { destroy: () => undefined };

  const setters = [...items].map((el) =>
    gsap.quickTo(el, 'skewY', { duration: MOTION.duration.fast, ease: MOTION.ease.out }),
  );

  const onScroll = ({ velocity }: Lenis): void => {
    const skew = gsap.utils.clamp(-MOTION.skew.max, MOTION.skew.max, velocity * MOTION.skew.factor);
    setters.forEach((set) => set(skew));
  };

  const unsubscribe = lenis.on('scroll', onScroll);
  return { destroy: unsubscribe };
}
