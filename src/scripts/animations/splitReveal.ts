import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(SplitText, ScrollTrigger);

/** Bölüm başlıklarında harfler maskenin altından yükselir. */
export function initSplitReveal(root: ParentNode = document): Disposable {
  const items = root.querySelectorAll<HTMLElement>('[data-anim="split"]');

  const splits = [...items].map((el) =>
    SplitText.create(el, {
      type: 'lines,chars',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 110,
          rotate: 6,
          duration: MOTION.duration.base,
          ease: MOTION.ease.out,
          stagger: MOTION.stagger.chars,
          scrollTrigger: { trigger: el, start: MOTION.start },
        }),
    }),
  );

  return { destroy: () => splits.forEach((s) => s.revert()) };
}
