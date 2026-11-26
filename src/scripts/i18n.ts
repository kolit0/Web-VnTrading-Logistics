import { dictionary, resolveKey, type Lang } from '../i18n/dictionary';

export function getCurrentLang(): Lang {
  const stored = localStorage.getItem('vn-lang');
  if (stored === 'es' || stored === 'en') {
    return stored;
  }
  const docLang = document.documentElement.lang;
  if (docLang === 'es' || docLang === 'en') {
    return docLang;
  }
  return 'en';
}

function updateDOMText(lang: Lang) {
  const metaDict = dictionary[lang].meta;
  document.title = metaDict.title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', metaDict.description);
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = resolveKey(lang, key);
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) {
      el.placeholder = resolveKey(lang, key);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) {
      el.setAttribute('aria-label', resolveKey(lang, key));
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang-btn');
    const isCurrent = btnLang === lang;
    btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
  });
}

function broadcastLangChange(lang: Lang) {
  document.dispatchEvent(
    new CustomEvent('vn:langchange', {
      detail: { lang },
    })
  );
}

export function initI18n() {
  const currentLang = getCurrentLang();
  document.documentElement.lang = currentLang;
  updateDOMText(currentLang);
  broadcastLangChange(currentLang);

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang-btn') as Lang;
      if (!nextLang || nextLang === getCurrentLang()) return;

      const activeTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : btn;

      localStorage.setItem('vn-lang', nextLang);
      document.documentElement.lang = nextLang;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hasViewTransition = typeof document.startViewTransition === 'function' && !prefersReducedMotion;

      if (hasViewTransition) {
        const heroHeading = document.getElementById('hero-heading');
        const heroLead = document.getElementById('hero-lead');

        if (heroHeading) heroHeading.style.viewTransitionName = 'hero-heading';
        if (heroLead) heroLead.style.viewTransitionName = 'hero-lead';

        const transition = document.startViewTransition(() => {
          updateDOMText(nextLang);
          broadcastLangChange(nextLang);
        });

        transition.ready.catch(() => {});
        transition.finished.finally(() => {
          if (heroHeading) heroHeading.style.removeProperty('view-transition-name');
          if (heroLead) heroLead.style.removeProperty('view-transition-name');
          activeTrigger.focus({ preventScroll: true });
        });
      } else {
        updateDOMText(nextLang);
        broadcastLangChange(nextLang);
      }
    });
  });
}
