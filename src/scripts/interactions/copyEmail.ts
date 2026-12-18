import type { Disposable } from '@/scripts/core/types';

const FEEDBACK_MS = 1800;

/** E-posta butonuna tıklayınca panoya kopyalar ve "Kopyalandı" gösterir. */
export function initCopyEmail(): Disposable {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy]');
  const timers = new Set<number>();

  const cleanups = [...buttons].map((btn) => {
    const onClick = async (): Promise<void> => {
      const value = btn.dataset['copy'] ?? '';
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        window.location.href = `mailto:${value}`;
        return;
      }
      btn.classList.add('is-copied');
      const id = window.setTimeout(() => {
        btn.classList.remove('is-copied');
        timers.delete(id);
      }, FEEDBACK_MS);
      timers.add(id);
    };
    btn.addEventListener('click', onClick);
    return () => btn.removeEventListener('click', onClick);
  });

  return {
    destroy: () => {
      cleanups.forEach((fn) => fn());
      timers.forEach((id) => window.clearTimeout(id));
    },
  };
}
