/** Tüm süre, easing ve eşik değerleri. Animasyon modüllerinde sihirli sayı yok. */
export const MOTION = {
  duration: { fast: 0.4, base: 0.8, slow: 1.2 },
  ease: {
    out: 'power3.out',
    inOut: 'power2.inOut',
    expo: 'expo.inOut',
    elastic: 'elastic.out(1, 0.4)',
  },
  stagger: { chars: 0.02, words: 0.08, items: 0.1 },
  start: 'top 85%',
  preloader: { count: 1.3, curtain: 0.6, maxWait: 2 },
  scramble: { duration: 1.4, chars: 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ01<>/{}' },
  skew: { max: 8, factor: 0.25 },
  magnetic: { strength: 0.35, duration: 0.6 },
  repel: { radius: 140, strength: 60 },
  /** travel: derinliğin ne kadarı gezilir; scroll: sabitli kalınan ekran sayısı. */
  tunnel: { travel: 0.82, roll: 6, scroll: 2.5, tilt: 8 },
} as const;

export const WEBGL = {
  particles: { desktop: 9000, mobile: 3500 },
  maxPixelRatio: 1.5,
  pointSize: 34,
  colors: { a: '#e10600', b: '#ffffff' },
} as const;
