import { ROBOT_DANCE, type Disposable } from '@/scripts/core/types';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];
const LOGO_CLICKS = 5;
const CLICK_WINDOW_MS = 1500;
const DANCE_MS = 4000;

/** Konami kodu ya da logoya 5 tık → robot dans eder. */
export function initEasterEgg(): Disposable {
  const logo = document.querySelector<HTMLElement>('[data-logo]');
  const robot = document.querySelector<HTMLElement>('[data-robot]');
  let keyIndex = 0;
  let clicks = 0;
  let clickTimer = 0;
  let danceTimer = 0;

  const dance = (): void => {
    window.dispatchEvent(new Event(ROBOT_DANCE));
    if (!robot) return;
    robot.hidden = false;
    window.clearTimeout(danceTimer);
    danceTimer = window.setTimeout(() => (robot.hidden = true), DANCE_MS);
  };

  const onKey = (e: KeyboardEvent): void => {
    keyIndex = e.key === KONAMI[keyIndex] ? keyIndex + 1 : e.key === KONAMI[0] ? 1 : 0;
    if (keyIndex === KONAMI.length) {
      keyIndex = 0;
      dance();
    }
  };

  const onLogo = (e: MouseEvent): void => {
    clicks += 1;
    window.clearTimeout(clickTimer);
    clickTimer = window.setTimeout(() => (clicks = 0), CLICK_WINDOW_MS);
    if (clicks >= LOGO_CLICKS) {
      e.preventDefault();
      clicks = 0;
      dance();
    }
  };

  window.addEventListener('keydown', onKey);
  logo?.addEventListener('click', onLogo);

  return {
    destroy: () => {
      window.removeEventListener('keydown', onKey);
      logo?.removeEventListener('click', onLogo);
      window.clearTimeout(clickTimer);
      window.clearTimeout(danceTimer);
    },
  };
}
