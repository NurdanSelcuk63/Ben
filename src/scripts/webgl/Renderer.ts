import { PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { gsap } from 'gsap';
import { WEBGL } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

export type SceneModule = Disposable & {
  update: (time: number, delta: number) => void;
  resize?: (width: number, height: number) => void;
};

/** Tek canvas, tek renderer. Görünmediğinde çizimi durdurur. */
export class Renderer implements Disposable {
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(45, 1, 0.1, 100);
  readonly gl: WebGLRenderer;
  private readonly host: HTMLElement;
  private readonly modules: SceneModule[] = [];
  private readonly resizeObserver: ResizeObserver;
  private readonly visibility: IntersectionObserver;
  private running = false;

  constructor(host: HTMLElement) {
    this.host = host;
    this.gl = new WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.gl.setPixelRatio(Math.min(window.devicePixelRatio, WEBGL.maxPixelRatio));
    this.camera.position.z = 6;
    host.appendChild(this.gl.domElement);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.visibility = new IntersectionObserver(([entry]) =>
      this.toggle(Boolean(entry?.isIntersecting)),
    );
    this.visibility.observe(host);
    this.resize();
  }

  get pixelRatio(): number {
    return this.gl.getPixelRatio();
  }

  add(module: SceneModule): void {
    this.modules.push(module);
    module.resize?.(this.host.clientWidth, this.host.clientHeight);
  }

  /** Kamera mesafesinde görünen dünya genişliği/yüksekliği. */
  viewSize(): { width: number; height: number } {
    const height = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z;
    return { width: height * this.camera.aspect, height };
  }

  private readonly tick = (time: number, deltaMs: number): void => {
    this.modules.forEach((m) => m.update(time, deltaMs / 1000));
    this.gl.render(this.scene, this.camera);
  };

  private toggle(visible: boolean): void {
    if (visible === this.running) return;
    this.running = visible;
    if (visible) gsap.ticker.add(this.tick);
    else gsap.ticker.remove(this.tick);
  }

  private resize(): void {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.gl.setSize(w, h);
    this.modules.forEach((m) => m.resize?.(w, h));
  }

  destroy(): void {
    this.toggle(false);
    this.resizeObserver.disconnect();
    this.visibility.disconnect();
    this.modules.forEach((m) => m.destroy());
    this.gl.dispose();
    this.gl.domElement.remove();
  }
}
