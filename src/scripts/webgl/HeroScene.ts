import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Points,
  ShaderMaterial,
  Vector2,
} from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEBGL } from '@/config/animation';
import { ROBOT_DANCE } from '@/scripts/core/types';
import type { Renderer, SceneModule } from './Renderer';
import vertexShader from './shaders/particles.vert?raw';
import fragmentShader from './shaders/particles.frag?raw';

gsap.registerPlugin(ScrollTrigger);

const RADIUS = 1.9;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Küre (Fibonacci) ve devre kartı ızgarası (yatay/dikey hatlar) konumlarını üretir. */
function createGeometry(count: number): BufferGeometry {
  const sphere = new Float32Array(count * 3);
  const grid = new Float32Array(count * 3);
  const random = new Float32Array(count);
  const lines = Math.ceil(Math.sqrt(count) / 2);

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = GOLDEN_ANGLE * i;
    sphere.set([Math.cos(theta) * r * RADIUS, y * RADIUS, Math.sin(theta) * r * RADIUS], i * 3);

    // Parçacıklar devre yolları gibi hatlar üzerinde dizilir.
    const horizontal = i % 2 === 0;
    const lane = ((Math.floor(i / 2) % lines) / lines - 0.5) * 7;
    const along = (Math.random() - 0.5) * 12;
    grid.set(horizontal ? [along, lane, -1] : [lane * 1.7, along * 0.6, -1], i * 3);

    random[i] = Math.random();
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(sphere, 3));
  geometry.setAttribute('aGrid', new BufferAttribute(grid, 3));
  geometry.setAttribute('aRandom', new BufferAttribute(random, 1));
  return geometry;
}

export function createHeroScene(
  renderer: Renderer,
  section: HTMLElement,
  count: number,
): SceneModule {
  const geometry = createGeometry(count);
  const uniforms = {
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uDance: { value: 0 },
    uSpin: { value: 0 },
    uSize: { value: WEBGL.pointSize },
    uPixelRatio: { value: renderer.pixelRatio },
    uMouse: { value: new Vector2(99, 99) },
    uColorA: { value: new Color(WEBGL.colors.a) },
    uColorB: { value: new Color(WEBGL.colors.b) },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  renderer.scene.add(points);

  // Mouse: ekran → dünya koordinatı; ayrıca sahne imlece doğru eğilir.
  const pointer = new Vector2();
  const onMove = (e: PointerEvent): void => {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    const { width, height } = renderer.viewSize();
    uniforms.uMouse.value.set((pointer.x * width) / 2, (pointer.y * height) / 2);
  };

  const progress = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => (uniforms.uProgress.value = self.progress),
  });

  const onDance = (): void => {
    gsap
      .timeline()
      .to(uniforms.uDance, { value: 1, duration: 0.4 })
      .to(uniforms.uDance, { value: 0, duration: 1.2, delay: 2.4 });
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener(ROBOT_DANCE, onDance);

  return {
    update: (time, delta) => {
      uniforms.uTime.value = time;
      const spin = 0.08 + uniforms.uDance.value * 2;
      uniforms.uSpin.value += delta * spin;
      points.rotation.x += (pointer.y * 0.3 - points.rotation.x) * 0.05;
      points.rotation.y += (pointer.x * 0.3 - points.rotation.y) * 0.05;
    },
    resize: (width) => {
      // Dar ekranlarda küreyi küçült ki başlıkla çakışmasın.
      points.scale.setScalar(width < 768 ? 0.7 : 1);
      uniforms.uPixelRatio.value = renderer.pixelRatio;
    },
    destroy: () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener(ROBOT_DANCE, onDance);
      progress.kill();
      renderer.scene.remove(points);
      geometry.dispose();
      material.dispose();
    },
  };
}
