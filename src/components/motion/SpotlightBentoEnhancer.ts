import { jumpToRfq, type RfqPreset } from './rfqHelper';

export function initSpotlightAndPresets(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-rfq-preset]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const preset = link.getAttribute('data-rfq-preset') as RfqPreset | null;
      if (!preset) return;
      e.preventDefault();
      jumpToRfq(preset);
    });
  });
}
