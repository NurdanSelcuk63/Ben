import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCROLL_LOCK, SCROLL_UNLOCK, type Disposable } from './types';

gsap.registerPlugin(ScrollTrigger);

export type SmoothScroll = Disposable & { lenis: Lenis };

export function initSmoothScroll(): SmoothScroll {
  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -60 } });
  const tick = (time: number): void => lenis.raf(time * 1000);
  const lock = (): void => lenis.stop();
  const unlock = (): void => lenis.start();

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  window.addEventListener(SCROLL_LOCK, lock);
  window.addEventListener(SCROLL_UNLOCK, unlock);

  return {
    lenis,
    destroy: () => {
      gsap.ticker.remove(tick);
      window.removeEventListener(SCROLL_LOCK, lock);
      window.removeEventListener(SCROLL_UNLOCK, unlock);
      lenis.destroy();
    },
  };
}
