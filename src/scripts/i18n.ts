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
  return 'es';
}

function updateDOMText(lang: Lang) {
  // Update document title and description
  const metaDict = dictionary[lang].meta;
  document.title = metaDict.title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', metaDict.description);
  }

  // Update all [data-i18n] elements
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = resolveKey(lang, key);
    }
  });

  // Update all [data-i18n-placeholder] inputs/textareas
  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) {
      el.placeholder = resolveKey(lang, key);
    }
  });

  // Update all [data-i18n-aria] aria-labels
  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) {
      el.setAttribute('aria-label', resolveKey(lang, key));
    }
  });

  // Update language buttons pressed state
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang-btn');
    const isCurrent = btnLang === lang;
    btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
  });
}

export function initI18n() {
  const currentLang = getCurrentLang();
  document.documentElement.lang = currentLang;
  updateDOMText(currentLang);

  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang-btn') as Lang;
      if (!nextLang || nextLang === getCurrentLang()) return;

      localStorage.setItem('vn-lang', nextLang);
      document.documentElement.lang = nextLang;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hasViewTransition = typeof document.startViewTransition === 'function' && !prefersReducedMotion;

      if (hasViewTransition) {
        // Assign temporary view-transition-names cleanly to unique visible primary elements
        const heroHeading = document.getElementById('hero-heading');
        const heroLead = document.getElementById('hero-lead');

        if (heroHeading) heroHeading.style.viewTransitionName = 'hero-heading';
        if (heroLead) heroLead.style.viewTransitionName = 'hero-lead';

        const transition = document.startViewTransition(() => {
          updateDOMText(nextLang);
        });

        transition.finished.finally(() => {
          if (heroHeading) heroHeading.style.removeProperty('view-transition-name');
          if (heroLead) heroLead.style.removeProperty('view-transition-name');
        });
      } else {
        updateDOMText(nextLang);
      }

      // Dispatch custom event for RFQ form and other components
      document.dispatchEvent(
        new CustomEvent('vn:langchange', {
          detail: { lang: nextLang },
        })
      );
    });
  });
}
