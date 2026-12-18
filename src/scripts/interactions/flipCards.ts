import type { Disposable } from '@/scripts/core/types';

/** Eğitim kartları: tıklayınca / Enter ile arka yüz açılır (hover CSS ile). */
export function initFlipCards(): Disposable {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-flip-card]');

  const cleanups = [...buttons].map((btn) => {
    const onClick = (): void => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!pressed));
    };
    btn.addEventListener('click', onClick);
    return () => btn.removeEventListener('click', onClick);
  });

  return { destroy: () => cleanups.forEach((fn) => fn()) };
}
