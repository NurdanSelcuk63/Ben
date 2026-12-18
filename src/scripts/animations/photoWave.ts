import { gsap } from 'gsap';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

/** Fotoğrafta dalga: SVG feTurbulence + feDisplacementMap. Üzerine gelince dalgalanır. */
export function initPhotoWave(): Disposable {
  const figure = document.querySelector<HTMLElement>('[data-wave]');
  const turbulence = document.querySelector<SVGFETurbulenceElement>('[data-wave-turbulence]');
  const displace = document.querySelector<SVGFEDisplacementMapElement>('[data-wave-displace]');
  if (!figure || !turbulence || !displace) return { destroy: () => undefined };

  const state = { freq: 0.002, scale: 0 };
  const render = (): void => {
    turbulence.setAttribute('baseFrequency', `${state.freq} ${state.freq * 4}`);
    displace.setAttribute('scale', String(state.scale));
  };

  const onEnter = (): void => {
    gsap.to(state, {
      freq: 0.012,
      scale: 40,
      duration: MOTION.duration.base,
      ease: MOTION.ease.out,
      onUpdate: render,
    });
  };
  const onLeave = (): void => {
    gsap.to(state, {
      freq: 0.002,
      scale: 0,
      duration: MOTION.duration.slow,
      ease: MOTION.ease.out,
      onUpdate: render,
    });
  };

  figure.addEventListener('pointerenter', onEnter);
  figure.addEventListener('pointerleave', onLeave);
  return {
    destroy: () => {
      figure.removeEventListener('pointerenter', onEnter);
      figure.removeEventListener('pointerleave', onLeave);
    },
  };
}
