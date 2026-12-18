import { gsap } from 'gsap';
import { MOTION } from '@/config/animation';
import { playScramble } from './scrambleTitle';

/** Preloader perdesi açılırken hero öğelerini sahneye getirir. */
export function playHeroIntro(): void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;

  const reveal = hero.querySelectorAll<HTMLElement>('[data-hero-reveal]');

  gsap
    .timeline({ defaults: { ease: MOTION.ease.out, duration: MOTION.duration.base } })
    .add(playScramble(hero), 0)
    .from(reveal, { y: 30, opacity: 0, stagger: MOTION.stagger.items }, 0.4);
}
