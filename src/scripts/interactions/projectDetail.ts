import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { MOTION } from '@/config/animation';
import { SCROLL_LOCK, SCROLL_UNLOCK, type Disposable } from '@/scripts/core/types';

gsap.registerPlugin(Flip);

/** Proje kartına tıklayınca kart Flip ile büyüyüp detay paneline dönüşür. */
export function initProjectDetail(animate: boolean): Disposable {
  const list = document.querySelector<HTMLElement>('[data-projects]');
  const backdrop = document.querySelector<HTMLElement>('[data-projects-backdrop]');
  if (!list || !backdrop) return { destroy: () => undefined };

  let open: HTMLElement | null = null;

  const flip = (card: HTMLElement, change: () => void): void => {
    const state = Flip.getState(card);
    change();
    if (animate) {
      Flip.from(state, {
        duration: MOTION.duration.base,
        ease: MOTION.ease.expo,
        absolute: true,
        zIndex: 120,
      });
    }
  };

  const setOpen = (card: HTMLElement | null): void => {
    const previous = open;
    if (previous) {
      flip(previous, () => previous.classList.remove('is-open'));
      previous
        .querySelector<HTMLButtonElement>('[data-project-toggle]')
        ?.setAttribute('aria-expanded', 'false');
    }
    open = card && card !== previous ? card : null;

    if (open) {
      const target = open;
      flip(target, () => target.classList.add('is-open'));
      const toggle = target.querySelector<HTMLButtonElement>('[data-project-toggle]');
      toggle?.setAttribute('aria-expanded', 'true');
      target
        .querySelector<HTMLButtonElement>('[data-project-close]')
        ?.focus({ preventScroll: true });
    }

    backdrop.classList.toggle('is-visible', Boolean(open));
    window.dispatchEvent(new Event(open ? SCROLL_LOCK : SCROLL_UNLOCK));
  };

  const onClick = (e: Event): void => {
    const el = e.target as HTMLElement;
    if (el.closest('[data-project-close]')) {
      const card = open;
      setOpen(null);
      card
        ?.querySelector<HTMLButtonElement>('[data-project-toggle]')
        ?.focus({ preventScroll: true });
      return;
    }
    const toggle = el.closest('[data-project-toggle]');
    if (toggle) setOpen(toggle.closest<HTMLElement>('[data-project]'));
  };
  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && open) setOpen(null);
  };
  const onBackdrop = (): void => setOpen(null);

  list.addEventListener('click', onClick);
  backdrop.addEventListener('click', onBackdrop);
  window.addEventListener('keydown', onKey);

  return {
    destroy: () => {
      list.removeEventListener('click', onClick);
      backdrop.removeEventListener('click', onBackdrop);
      window.removeEventListener('keydown', onKey);
    },
  };
}
