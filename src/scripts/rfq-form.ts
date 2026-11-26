import { dictionary, type Lang } from '../i18n/dictionary';
import { getCurrentLang } from './i18n';

interface FieldState {
  edited: boolean;
  blurred: boolean;
}

function linkError(el: HTMLElement, shown: boolean) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length > 0) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
}

function renderFieldErrorText(errorEl: HTMLElement, message: string) {
  errorEl.textContent = '';
  if (!message) {
    errorEl.classList.remove('is-visible');
    return;
  }

  const icon = document.createElement('span');
  icon.setAttribute('role', 'img');
  icon.setAttribute('aria-label', 'Error');
  icon.textContent = '⚠';

  const text = document.createElement('span');
  text.textContent = message;

  errorEl.append(icon, text);
  errorEl.classList.add('is-visible');
}

export function initRfqForm() {
  const form = document.getElementById('rfq-form') as HTMLFormElement | null;
  if (!form) return;

  const feedback = document.getElementById('rfq-feedback') as HTMLElement | null;
  const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;
  const submitLabel = submitBtn?.querySelector<HTMLElement>('[data-i18n]') ?? null;
  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'input:not([type="radio"]):not([name="company_website"]), textarea'
  );

  const states = new WeakMap<HTMLElement, FieldState>();

  // Single centralized polite live region for blur error announcements
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer: number | undefined;
  let announcedField: HTMLElement | null = null;

  const announceError = (field: HTMLInputElement | HTMLTextAreaElement, message: string) => {
    const labelText = field.labels?.[0]?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = field;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = labelText ? `${labelText}: Error — ${message}` : `Error — ${message}`;
    }, 500);
  };

  function validateField(field: HTMLInputElement | HTMLTextAreaElement, announce = false): boolean {
    const lang: Lang = getCurrentLang();
    const rfqDict = dictionary[lang].rfq;

    field.setCustomValidity('');

    let errorMsg = '';
    if (field.validity.valueMissing || field.validity.tooShort || field.validity.typeMismatch) {
      if (field.name === 'fullName') errorMsg = rfqDict.nameError;
      else if (field.name === 'corporateEmail') errorMsg = rfqDict.emailError;
      else if (field.name === 'companyName') errorMsg = rfqDict.companyError;
      else if (field.name === 'technicalSpecs') errorMsg = rfqDict.specsError;
      else errorMsg = rfqDict.summaryError;
    }

    const errorId = field.dataset.error || `${field.id}-error`;
    const errorEl = document.getElementById(errorId);

    if (errorMsg) {
      field.setCustomValidity(errorMsg);
      field.setAttribute('aria-invalid', 'true');
      linkError(field, true);
      if (errorEl) renderFieldErrorText(errorEl, errorMsg);
      if (typeof CSS !== 'undefined' && !CSS.supports('selector(:user-invalid)')) {
        field.classList.add('user-invalid-fallback');
      }
      if (announce) announceError(field, errorMsg);
      return false;
    }

    field.setCustomValidity('');
    field.setAttribute('aria-invalid', 'false');
    linkError(field, false);
    if (errorEl) renderFieldErrorText(errorEl, '');
    field.classList.remove('user-invalid-fallback');
    if (announcedField === field) {
      window.clearTimeout(announceTimer);
      announcer.textContent = '';
    }
    return true;
  }

  fields.forEach((field) => {
    states.set(field, { edited: false, blurred: false });

    field.addEventListener('input', () => {
      const state = states.get(field);
      if (state) state.edited = true;

      field.setCustomValidity('');
      field.setAttribute('aria-invalid', 'false');
      linkError(field, false);

      const errorId = field.dataset.error || `${field.id}-error`;
      const errorEl = document.getElementById(errorId);
      if (errorEl) renderFieldErrorText(errorEl, '');
      field.classList.remove('user-invalid-fallback');

      if (announcedField === field) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    });

    field.addEventListener(
      'blur',
      () => {
        const state = states.get(field);
        if (!state || !state.edited) return;
        state.blurred = true;
        validateField(field, true);
      },
      true
    );
  });

  document.addEventListener('vn:langchange', () => {
    fields.forEach((field) => {
      const state = states.get(field);
      if (state && state.blurred && field.getAttribute('aria-invalid') === 'true') {
        validateField(field, false);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honeypot = form.querySelector('[name="company_website"]') as HTMLInputElement | null;
    if (honeypot && honeypot.value.trim() !== '') {
      return;
    }

    let firstInvalid: HTMLElement | null = null;
    let allValid = true;

    fields.forEach((field) => {
      const state = states.get(field);
      if (state) {
        state.edited = true;
        state.blurred = true;
      }
      if (!validateField(field, false)) {
        allValid = false;
        if (!firstInvalid) {
          firstInvalid = field;
        }
      }
    });

    const lang: Lang = getCurrentLang();
    const rfqDict = dictionary[lang].rfq;

    if (!allValid) {
      if (firstInvalid) {
        (firstInvalid as HTMLElement).focus();
      }
      if (feedback) {
        feedback.hidden = false;
        feedback.className = 'vn-feedback vn-feedback--error';
        feedback.textContent = '';
        const icon = document.createElement('span');
        icon.setAttribute('role', 'img');
        icon.setAttribute('aria-label', 'Error');
        icon.textContent = '⚠ ';
        const text = document.createElement('span');
        text.textContent = rfqDict.summaryError;
        feedback.append(icon, text);
      }
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = rfqDict.submitting;

    const year = new Date().getFullYear();
    const fallbackRef = `VN-RFQ-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
    let referenceId = fallbackRef;

    try {
      const formData = new FormData(form);
      formData.set('lang', lang);
      const res = await fetch('./api/rfq.php', {
        method: 'POST',
        body: formData,
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const json = (await res.json().catch(() => null)) as { ok?: boolean; reference?: string } | null;
        if (json?.ok && json.reference) {
          referenceId = json.reference;
        }
      }
    } catch {
      // Static preview or offline fallback gracefully keeps local reference folio
    }

    form.reset();
    fields.forEach((field) => {
      states.set(field, { edited: false, blurred: false });
      field.setCustomValidity('');
      field.setAttribute('aria-invalid', 'false');
      linkError(field, false);
      field.classList.remove('user-invalid-fallback');
      const errorId = field.dataset.error || `${field.id}-error`;
      const errorEl = document.getElementById(errorId);
      if (errorEl) renderFieldErrorText(errorEl, '');
    });

    if (submitBtn) submitBtn.disabled = false;
    if (submitLabel) submitLabel.textContent = dictionary[getCurrentLang()].rfq.submit;

    if (feedback) {
      const latestDict = dictionary[getCurrentLang()].rfq;
      feedback.hidden = false;
      feedback.className = 'vn-feedback vn-feedback--success';
      feedback.textContent = '';

      const msgSpan = document.createElement('span');
      msgSpan.textContent = `✓ ${latestDict.successPrefix} (${referenceId}) — ${latestDict.successBody}`;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'vn-feedback__copy';
      copyBtn.textContent = latestDict.copyRef;
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(referenceId).then(() => {
          copyBtn.textContent = dictionary[getCurrentLang()].rfq.copiedRef;
        });
      });

      feedback.append(msgSpan, copyBtn);
    }
  });
}
