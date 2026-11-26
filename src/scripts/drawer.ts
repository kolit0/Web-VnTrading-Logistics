export function canTransitionDisplay(): boolean {
  return typeof CSS !== 'undefined' && CSS.supports('transition-behavior', 'allow-discrete');
}

export function supportsTopLayerExit(): boolean {
  return typeof CSS !== 'undefined' && CSS.supports('overlay', 'auto') && canTransitionDisplay();
}

export function initDrawer() {
  const dialog = document.getElementById('mobile-drawer') as HTMLDialogElement | null;
  const openBtn = document.getElementById('drawer-open') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('drawer-close') as HTMLButtonElement | null;

  if (!dialog || !openBtn) return;

  const closeDrawer = () => {
    if (!dialog.open) return;

    if (!supportsTopLayerExit()) {
      // Fallback close animation sequence for browsers without full top-layer exit transition support (e.g. Firefox bug 1882408)
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      const animPromises = animations.map((a) => a.finished);
      const timeoutPromise = new Promise((r) => setTimeout(r, 600));

      Promise.race([Promise.allSettled(animPromises), timeoutPromise]).finally(() => {
        dialog.removeAttribute('data-closing');
        dialog.close();
        openBtn.setAttribute('aria-expanded', 'false');
        openBtn.focus();
      });
    } else {
      dialog.close();
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => {
    if (!dialog.open) {
      dialog.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
      // Focus first focusable element inside drawer or close button
      if (closeBtn) {
        closeBtn.focus();
      }
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  // Backdrop click outside .vn-drawer__sheet
  dialog.addEventListener('click', (e) => {
    const sheet = dialog.querySelector('.vn-drawer__sheet');
    if (sheet && !sheet.contains(e.target as Node)) {
      closeDrawer();
    }
  });

  // Nav links inside drawer
  dialog.querySelectorAll('.vn-drawer__nav a').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Esc / cancel event
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDrawer();
  });
}
