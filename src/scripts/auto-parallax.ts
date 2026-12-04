/**
 * Progressive enhancement for `<img-auto-parallax>` using precompiled depth maps.
 * Preserves SSR `<picture>` AVIF/WebP delivery for instant LCP and falls back cleanly
 * when reduced motion is preferred, context is insecure, or WebGPU/WebGL fails.
 */

function waitForImageReady(img: HTMLImageElement): Promise<boolean> {
  if (img.complete) {
    return Promise.resolve(img.naturalWidth > 0);
  }
  return new Promise((resolve) => {
    const onLoad = () => {
      cleanup();
      resolve(img.naturalWidth > 0);
    };
    const onError = () => {
      cleanup();
      resolve(false);
    };
    const cleanup = () => {
      img.removeEventListener('load', onLoad);
      img.removeEventListener('error', onError);
    };
    img.addEventListener('load', onLoad, { once: true });
    img.addEventListener('error', onError, { once: true });
  });
}

function upgradeImage(img: HTMLImageElement): void {
  const depthUrl = img.getAttribute('data-auto-parallax');
  if (!depthUrl || img.dataset.parallaxUpgraded === 'true') return;

  const container = img.closest('picture') ?? img;
  const parent = container.parentElement;
  if (!parent) return;

  img.dataset.parallaxUpgraded = 'true';

  const setup = async () => {
    const ok = await waitForImageReady(img);
    if (!ok || !container.isConnected) return;

    const el = document.createElement('img-auto-parallax');
    const resolvedSrc = img.currentSrc || img.src;
    el.setAttribute('src', resolvedSrc);
    el.setAttribute('src-depth', depthUrl);
    el.setAttribute('alt', img.alt);

    const widthAttr = img.getAttribute('width');
    const heightAttr = img.getAttribute('height');
    if (widthAttr) el.setAttribute('width', widthAttr);
    if (heightAttr) el.setAttribute('height', heightAttr);

    const loadingAttr = img.getAttribute('loading');
    if (loadingAttr) el.setAttribute('loading', loadingAttr);

    const strength = img.getAttribute('data-parallax-strength') ?? '0.028';
    const focusDepth = img.getAttribute('data-parallax-focus') ?? '0.5';
    const focusBlur = img.getAttribute('data-parallax-focus-blur');
    const focusBlurOn = img.getAttribute('data-parallax-focus-blur-on');
    const idle = img.getAttribute('data-parallax-idle');

    el.setAttribute('strength', strength);
    el.setAttribute('focus-depth', focusDepth);
    if (focusBlur) el.setAttribute('focus-blur', focusBlur);
    if (focusBlurOn) el.setAttribute('focus-blur-on', focusBlurOn);
    el.setAttribute('smoothing', '160');
    el.setAttribute('trigger', 'auto');
    if (idle) el.setAttribute('idle', idle);

    if (img.className) {
      el.className = `${img.className} vn-parallax-staging`;
    } else {
      el.className = 'vn-parallax-staging';
    }

    let settled = false;
    const onReady = () => {
      if (settled) return;
      settled = true;
      el.classList.remove('vn-parallax-staging');
      if (container.isConnected) {
        container.remove();
      }
    };

    const onError = () => {
      if (settled) return;
      settled = true;
      el.remove();
    };

    el.addEventListener('parallax-ready', onReady, { once: true });
    el.addEventListener('parallax-error', onError, { once: true });

    parent.insertBefore(el, container.nextSibling);
  };

  if (img.getAttribute('loading') === 'lazy' && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void setup();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(container);
  } else {
    void setup();
  }
}

export function initAutoParallax(): void {
  if (typeof window === 'undefined' || !window.isSecureContext) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll<HTMLImageElement>('img[data-auto-parallax]');
  if (targets.length === 0) return;

  const start = async () => {
    try {
      await import('img-auto-parallax/define');
      targets.forEach((img) => upgradeImage(img));
    } catch {
      // Keep native <picture> images untouched if enhancement fails
    }
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(
      () => {
        void start();
      },
      { timeout: 1500 }
    );
  } else {
    globalThis.setTimeout(() => {
      void start();
    }, 150);
  }
}
