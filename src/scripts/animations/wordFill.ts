import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(SplitText, ScrollTrigger);

/** Kaydırdıkça kelimeler soluktan tam renge dolar (scrub). */
export function initWordFill(root: ParentNode = document): Disposable {
  const items = root.querySelectorAll<HTMLElement>('[data-anim="word-fill"]');

  const splits = [...items].map((el) =>
    SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: 'none',
            stagger: MOTION.stagger.words,
            scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
          },
        ),
    }),
  );

  return { destroy: () => splits.forEach((s) => s.revert()) };
}
