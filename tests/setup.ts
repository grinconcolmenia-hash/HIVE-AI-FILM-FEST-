import '@testing-library/jest-dom/vitest';

// jsdom does not ship window.matchMedia — Spotlight + HeroBackgroundReveal
// use it to detect fine pointers. Stub it to return "no match" so the cursor
// listeners stay inactive during tests.
if (typeof window !== 'undefined' && typeof window.matchMedia === 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// motion's `whileInView` uses IntersectionObserver, which jsdom does not ship.
// Provide a minimal stub that triggers the "in view" callback immediately so
// Reveal-wrapped content renders for tests.
if (typeof globalThis.IntersectionObserver === 'undefined') {
  class IO {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) {
      this.callback(
        [{ isIntersecting: true, target, intersectionRatio: 1 } as IntersectionObserverEntry],
        this as unknown as IntersectionObserver,
      );
    }
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
    root = null;
    rootMargin = '';
    thresholds = [];
  }
  globalThis.IntersectionObserver = IO as unknown as typeof IntersectionObserver;
}
