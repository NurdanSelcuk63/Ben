const query = (q: string): boolean => window.matchMedia(q).matches;

export const prefersReducedMotion = (): boolean => query('(prefers-reduced-motion: reduce)');
export const isFinePointer = (): boolean => query('(hover: hover) and (pointer: fine)');
export const isSmallScreen = (): boolean => query('(max-width: 768px)');
