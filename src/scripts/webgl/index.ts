import { WEBGL } from '@/config/animation';
import { isSmallScreen } from '@/scripts/core/motion';
import type { Disposable } from '@/scripts/core/types';
import { Renderer } from './Renderer';
import { createHeroScene } from './HeroScene';

/** Bu dosya dinamik import ile yüklenir: Three.js ana paketi şişirmez. */
export function initWebGL(host: HTMLElement, section: HTMLElement): Disposable {
  const renderer = new Renderer(host);
  const count = isSmallScreen() ? WEBGL.particles.mobile : WEBGL.particles.desktop;
  renderer.add(createHeroScene(renderer, section, count));
  return renderer;
}
