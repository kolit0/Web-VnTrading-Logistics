export type RfqPreset = 'downtime' | 'spares' | 'raw' | 'logistics';

export function jumpToRfq(preset: RfqPreset, specPrefill?: string): void {
  if (typeof document === 'undefined') return;

  const radio = document.querySelector<HTMLInputElement>(
    `#rfq-form input[name="priorityType"][value="${preset}"]`
  );
  if (radio) {
    radio.checked = true;
    radio.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const specs = document.getElementById('rfq-specs') as HTMLTextAreaElement | null;
  if (specs && specPrefill && specs.value.trim() === '') {
    specs.value = specPrefill;
    specs.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const section = document.getElementById('emergencias-rfq');
  if (section) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }

  window.setTimeout(() => {
    const nameInput = document.getElementById('rfq-name') as HTMLInputElement | null;
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  }, 380);
}
