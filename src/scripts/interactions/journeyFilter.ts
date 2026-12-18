import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION } from '@/config/animation';
import type { Disposable } from '@/scripts/core/types';

gsap.registerPlugin(Flip, ScrollTrigger);

type Filter = 'all' | 'software' | 'teaching';

/** ?odak=yazilim / ?odak=egitim adres parametrelerini filtreye çevirir. */
const QUERY_MAP: Record<string, Filter> = { yazilim: 'software', egitim: 'teaching' };

/** [Tümü] [Yazılım] [Eğitim] anahtarı. Flip ile kartlar yeniden dizilir. */
export function initJourneyFilter(animate: boolean): Disposable {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-track]');
  if (!buttons.length) return { destroy: () => undefined };

  const apply = (filter: Filter, withFlip: boolean): void => {
    const state = Flip.getState(cards);

    buttons.forEach((btn) =>
      btn.setAttribute('aria-pressed', String(btn.dataset['filter'] === filter)),
    );
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset['track'] !== filter;
    });

    if (withFlip) {
      Flip.from(state, {
        duration: MOTION.duration.base,
        ease: MOTION.ease.out,
        scale: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.8 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    } else {
      ScrollTrigger.refresh();
    }
  };

  const onClick = (event: Event): void => {
    const btn = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
    if (btn) apply((btn.dataset['filter'] as Filter | undefined) ?? 'all', animate);
  };

  const initial = QUERY_MAP[new URLSearchParams(location.search).get('odak') ?? ''];
  if (initial) apply(initial, false);

  const group = buttons[0]?.parentElement;
  group?.addEventListener('click', onClick);
  return { destroy: () => group?.removeEventListener('click', onClick) };
}
