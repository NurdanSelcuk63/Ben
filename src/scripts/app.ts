import { isFinePointer, prefersReducedMotion } from './core/motion';
import { initSmoothScroll } from './core/scroll';
import { initThemeSwitch } from './core/theme';
import { runPreloader, skipPreloader } from './animations/preloader';
import { playHeroIntro } from './animations/heroIntro';
import { initSplitReveal } from './animations/splitReveal';
import { initWordFill } from './animations/wordFill';
import { initFadeUp } from './animations/fadeUp';
import { initVelocitySkew } from './animations/velocitySkew';
import { initHorizontalJourney } from './animations/horizontalJourney';
import { initCards3d } from './animations/cards3d';
import { initAwards } from './animations/awards';
import { initTunnel } from './animations/tunnel';
import { initSkillBands } from './animations/skillBands';
import { initPhotoWave } from './animations/photoWave';
import { initCursor } from './interactions/cursor';
import { initMagnetic } from './interactions/magnetic';
import { initCopyEmail } from './interactions/copyEmail';
import { initJourneyFilter } from './interactions/journeyFilter';
import { initProjectDetail } from './interactions/projectDetail';
import { initFlipCards } from './interactions/flipCards';
import { initLetterRepel } from './interactions/letterRepel';
import { initEasterEgg } from './interactions/easterEgg';

/** Ağır modülü (Three.js) yalnızca bölüm ekrana yaklaşınca yükler. */
function whenNear(el: Element, load: () => void): void {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      load();
    },
    { rootMargin: '50% 0px' },
  );
  io.observe(el);
}

function initHeavyEffects(): void {
  const heroCanvas = document.querySelector<HTMLElement>('[data-hero-canvas]');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (heroCanvas && hero) {
    whenNear(hero, () => {
      void import('./webgl').then(({ initWebGL }) => initWebGL(heroCanvas, hero));
    });
  }
}

function main(): void {
  const reduced = prefersReducedMotion();

  // Hareket tercihinden bağımsız çalışan temel işlevler.
  initCopyEmail();
  initFlipCards();
  initJourneyFilter(!reduced);
  initProjectDetail(!reduced);
  initEasterEgg();

  if (reduced) {
    initThemeSwitch();
    skipPreloader();
    return;
  }

  document.documentElement.classList.add('motion');
  const { lenis } = initSmoothScroll();

  // Pin, kendinden sonraki tüm tetikleyicilerin konumunu etkiler: önce o kurulur.
  initHorizontalJourney();
  initTunnel();
  initThemeSwitch();
  runPreloader(playHeroIntro);
  initSplitReveal();
  initWordFill();
  initFadeUp();
  initSkillBands();
  initVelocitySkew(lenis);
  initCards3d();
  initAwards();
  initHeavyEffects();

  if (isFinePointer()) {
    initCursor();
    initMagnetic();
    initLetterRepel();
    initPhotoWave();
  }
}

main();
