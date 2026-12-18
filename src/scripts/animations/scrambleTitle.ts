import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { MOTION } from '@/config/animation';

gsap.registerPlugin(ScrambleTextPlugin);

/** Hero ismini şifreli harflerden çözer. */
export function playScramble(root: ParentNode = document): gsap.core.Timeline {
  const items = root.querySelectorAll<HTMLElement>('[data-anim="scramble"]');
  const tl = gsap.timeline();

  items.forEach((el, i) => {
    const text = el.textContent ?? '';
    tl.to(
      el,
      {
        duration: MOTION.scramble.duration,
        scrambleText: { text, chars: MOTION.scramble.chars, revealDelay: 0.3, speed: 0.6 },
        ease: 'none',
      },
      i * 0.15,
    );
  });

  return tl;
}
