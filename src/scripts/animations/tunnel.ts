import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(ScrollTrigger);

/** Bölüm sabitlenir; kaydırdıkça kamera 3D yazı tünelinin içinde ilerler. */
export function initTunnel(): Disposable {
  const section = document.querySelector<HTMLElement>('[data-tunnel]');
  const box = section?.querySelector<HTMLElement>('[data-tunnel-box]');
  const cam = section?.querySelector<HTMLElement>('[data-tunnel-cam]');
  if (!section || !box || !cam) return { destroy: () => undefined };

  const depth = (): number => parseFloat(getComputedStyle(section).getPropertyValue('--depth'));
  const { travel, roll, scroll, tilt } = MOTION.tunnel;

  const tween = gsap.fromTo(
    box,
    { z: 0, rotateZ: -roll },
    {
      z: () => depth() * travel,
      rotateZ: roll,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${scroll * 100}%`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    },
  );

  // İmleçle hafif bakış açısı değişimi.
  const toX = gsap.quickTo(cam, 'rotateX', {
    duration: MOTION.duration.slow,
    ease: MOTION.ease.out,
  });
  const toY = gsap.quickTo(cam, 'rotateY', {
    duration: MOTION.duration.slow,
    ease: MOTION.ease.out,
  });
  const onMove = (e: PointerEvent): void => {
    toY((e.clientX / window.innerWidth - 0.5) * tilt);
    toX(-(e.clientY / window.innerHeight - 0.5) * tilt);
  };
  section.addEventListener('pointermove', onMove);

  return {
    destroy: () => {
      section.removeEventListener('pointermove', onMove);
      tween.scrollTrigger?.kill();
      tween.kill();
    },
  };
}
