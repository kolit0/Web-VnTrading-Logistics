export function initScrollFallbacks() {
  const prefersNoMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (!prefersNoMotion) return;

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  if (!supportsScrollTimeline) {
    const scrollProgress = document.getElementById('scroll-progress');
    const siteHeader = document.getElementById('site-header');
    let ticking = false;

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;

      if (scrollProgress) {
        scrollProgress.style.transform = `scaleX(${progress})`;
      }

      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', scrollTop > 30);
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    onScroll();
  }

  const supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

  if (!supportsViewTimeline) {
    document.documentElement.classList.add('scroll-fallback');
    const revealElements = document.querySelectorAll('[data-reveal], [data-corridor-stage]');
    if (revealElements.length > 0) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              if (entry.target.hasAttribute('data-corridor-stage')) {
                entry.target.classList.add('is-active');
              }
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: [0, 0.2, 0.5, 0.85, 1],
        }
      );

      revealElements.forEach((el) => observer.observe(el));
    }
  }
}
