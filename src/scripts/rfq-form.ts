import { dictionary, type Lang } from '../i18n/dictionary';
import { getCurrentLang } from './i18n';

interface FieldState {
  edited: boolean;
  blurred: boolean;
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

  fields.forEach((field) => {
    states.set(field, { edited: false, blurred: false });

    field.addEventListener('input', () => {
      const state = states.get(field);
      if (state) state.edited = true;

      field.setCustomValidity('');
      field.setAttribute('aria-invalid', 'false');

      const errorId = `${field.id}-error`;
      const errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
      field.classList.remove('is-invalid-fallback');
    });

    field.addEventListener(
      'blur',
      () => {
        const state = states.get(field);
        if (!state || !state.edited) return;
        state.blurred = true;
        validateField(field);
      },
      true
    );
  });

  document.addEventListener('vn:langchange', () => {
    fields.forEach((field) => {
      const state = states.get(field);
      if (state && state.blurred && !field.validity.valid) {
        validateField(field);
      }
    });
  });

  function validateField(field: HTMLInputElement | HTMLTextAreaElement): boolean {
    const lang: Lang = getCurrentLang();
    const rfqDict = dictionary[lang].rfq;

    let errorMsg = '';
    if (field.validity.valueMissing || field.validity.tooShort || field.validity.typeMismatch) {
      if (field.name === 'fullName') errorMsg = rfqDict.nameError;
      else if (field.name === 'corporateEmail') errorMsg = rfqDict.emailError;
      else if (field.name === 'companyName') errorMsg = rfqDict.companyError;
      else if (field.name === 'technicalSpecs') errorMsg = rfqDict.specsError;
      else errorMsg = rfqDict.summaryError;
    }

    const errorId = `${field.id}-error`;
    const errorEl = document.getElementById(errorId);

    if (errorMsg) {
      field.setCustomValidity(errorMsg);
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = `⚠ ${errorMsg}`;
        errorEl.classList.add('is-visible');
      }
      if (typeof CSS !== 'undefined' && !CSS.supports('selector(:user-invalid)')) {
        field.classList.add('is-invalid-fallback');
      }
      return false;
    } else {
      field.setCustomValidity('');
      field.setAttribute('aria-invalid', 'false');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
      field.classList.remove('is-invalid-fallback');
      return true;
    }
  }

  form.addEventListener('submit', (e) => {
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
      if (!validateField(field)) {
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
        feedback.textContent = `⚠ ${rfqDict.summaryError}`;
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
    }
    if (submitLabel) {
      submitLabel.textContent = rfqDict.submitting;
    }

    setTimeout(() => {
      const year = new Date().getFullYear();
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `VN-RFQ-${year}-${randomId}`;

      form.reset();
      fields.forEach((field) => {
        states.set(field, { edited: false, blurred: false });
        field.setCustomValidity('');
        field.setAttribute('aria-invalid', 'false');
        field.classList.remove('is-invalid-fallback');
      });

      if (submitBtn) {
        submitBtn.disabled = false;
      }
      if (submitLabel) {
        submitLabel.textContent = dictionary[getCurrentLang()].rfq.submit;
      }

      if (feedback) {
        const latestDict = dictionary[getCurrentLang()].rfq;
        feedback.hidden = false;
        feedback.className = 'vn-feedback vn-feedback--success';
        feedback.textContent = `✓ ${latestDict.successPrefix} (${referenceId}) — ${latestDict.successBody}`;
      }
    }, 350);
  });
}
