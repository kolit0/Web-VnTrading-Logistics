import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

let heroSplit: SplitText | null = null;
let manifestoSplit: SplitText | null = null;
let manifestoTween: gsap.core.Tween | null = null;
let lenisInstance: Lenis | null = null;

function runHeroSplitReveal(prefersReduced: boolean) {
  const heroTitle = document.getElementById('hero-heading');
  if (!heroTitle) return;

  const latestText = heroTitle.textContent ?? '';
  heroSplit?.revert();
  heroSplit = null;
  if (latestText) {
    heroTitle.textContent = latestText;
  }

  if (prefersReduced) return;

  heroSplit = SplitText.create(heroTitle, {
    type: 'words',
    mask: 'words',
  });

  gsap.from(heroSplit.words, {
    yPercent: 112,
    opacity: 0,
    duration: 0.85,
    ease: 'power4.out',
    stagger: 0.042,
    clearProps: 'transform,opacity',
  });
}

function setupManifestoScrub(prefersReduced: boolean) {
  const manifesto = document.getElementById('about-manifesto');
  if (!manifesto) return;

  const latestText = manifesto.textContent ?? '';
  manifestoTween?.scrollTrigger?.kill();
  manifestoTween?.kill();
  manifestoTween = null;

  manifestoSplit?.revert();
  manifestoSplit = null;
  if (latestText) {
    manifesto.textContent = latestText;
  }

  if (prefersReduced) {
    gsap.set(manifesto, { opacity: 1 });
    return;
  }

  manifestoSplit = SplitText.create(manifesto, { type: 'words' });

  manifestoTween = gsap.fromTo(
    manifestoSplit.words,
    { opacity: 0.28 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.045,
      scrollTrigger: {
        trigger: manifesto,
        start: 'top 84%',
        end: 'bottom 50%',
        scrub: 0.6,
      },
    }
  );
}

export function initMotionOrchestrator(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.documentElement.classList.add('vn-js-ready');

  // 0. Intro Curtain Loader (Logo + Progress Bar -> Slides Up)
  const introCurtain = document.getElementById('intro-curtain');
  let heroEntranceTriggered = false;

  const triggerHeroEntrance = () => {
    if (heroEntranceTriggered) return;
    heroEntranceTriggered = true;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      runHeroSplitReveal(prefersReduced);
      if (!prefersReduced) {
        const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-enter]');
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 22,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.08,
            delay: 0.08,
            clearProps: 'transform,opacity',
          });
        }
      }
    });
  };

  if (introCurtain) {
    let curtainDone = false;
    const liftCurtain = () => {
      if (curtainDone) return;
      curtainDone = true;
      introCurtain.classList.add('is-done');
      triggerHeroEntrance();
      window.setTimeout(() => {
        introCurtain.style.display = 'none';
      }, 900);
    };

    if (prefersReduced) {
      introCurtain.style.display = 'none';
      triggerHeroEntrance();
    } else {
      window.setTimeout(liftCurtain, 620);
      window.setTimeout(liftCurtain, 1300);
    }
  } else {
    triggerHeroEntrance();
  }

  // 1. Lenis Smooth Scrolling synced to GSAP Ticker
  if (!prefersReduced) {
    lenisInstance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Route internal hash navigation through Lenis cleanly
    document.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;
      e.preventDefault();
      lenisInstance?.scrollTo(dest, { offset: -74 });
    });
  }

  // 2. Sticky Header State + Fallback Progress Hairline
  const header = document.getElementById('site-header');
  if (header) {
    ScrollTrigger.create({
      start: 28,
      onUpdate: (self) => {
        header.classList.toggle('is-scrolled', self.scroll() > 28);
      },
    });
  }

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress && !supportsScrollTimeline && !prefersReduced) {
    gsap.to(scrollProgress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });
  }

  // 3. Topbar Nav + Right-Side Route-Rail Scrollbar & Section Sync (1:1 Drag + Section Nodes)
  const sideRailNav = document.getElementById('side-route-nav');
  const railTrack = document.getElementById('side-rail-track');
  const railFill = document.getElementById('side-rail-fill');
  const railThumb = document.getElementById('side-rail-thumb');
  const headerNavLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.vn-header__nav-link'));
  const railLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.vn-side-rail__link'));
  const railSections = railLinks
    .map((link) => {
      const id = link.dataset.railTarget;
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter((item): item is { link: HTMLAnchorElement; el: HTMLElement } => item !== null);

  if (railSections.length > 0) {
    const syncSideRail = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const docProgress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      const probeY = scrollY + window.innerHeight * 0.36;

      let activeIdx = 0;
      for (let i = 0; i < railSections.length; i++) {
        if (probeY >= railSections[i].el.offsetTop) {
          activeIdx = i;
        }
      }

      if (maxScroll > 0 && scrollY >= maxScroll - 24) {
        activeIdx = railSections.length - 1;
      }

      const activeId = railSections[activeIdx]?.el.id;
      headerNavLinks.forEach((hLink) => {
        const match = activeId && hLink.getAttribute('href') === `#${activeId}`;
        hLink.classList.toggle('target-current', Boolean(match));
        if (match) {
          hLink.setAttribute('aria-current', 'location');
        } else {
          hLink.removeAttribute('aria-current');
        }
      });

      railSections.forEach(({ link }, idx) => {
        const isActive = idx === activeIdx;
        const isPassed = idx < activeIdx;
        link.classList.toggle('is-active', isActive);
        link.classList.toggle('is-passed', isPassed);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      if (railFill) {
        railFill.style.transform = `scaleY(${docProgress.toFixed(4)})`;
      }

      if (railThumb) {
        railThumb.style.top = `${(docProgress * 100).toFixed(2)}%`;
      }
    };

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: syncSideRail,
    });
    window.addEventListener('resize', syncSideRail, { passive: true });
    syncSideRail();

    // Pointer Drag & Track-Click Scrollbar Replacement
    if (sideRailNav && railTrack) {
      let isDragging = false;
      let didDrag = false;
      let startY = 0;

      const scrubToPointer = (clientY: number) => {
        const rect = railTrack.getBoundingClientRect();
        if (rect.height <= 0) return;
        const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const targetY = ratio * maxScroll;
        if (lenisInstance) {
          lenisInstance.scrollTo(targetY, { immediate: true });
        } else {
          window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        }
      };

      sideRailNav.addEventListener('pointerdown', (e: PointerEvent) => {
        if (e.button !== 0) return;
        isDragging = true;
        didDrag = false;
        startY = e.clientY;
        sideRailNav.classList.add('is-dragging');

        const clickedLink = (e.target as HTMLElement | null)?.closest('.vn-side-rail__link');
        if (!clickedLink) {
          didDrag = true;
          scrubToPointer(e.clientY);
        }
      });

      window.addEventListener('pointermove', (e: PointerEvent) => {
        if (!isDragging) return;
        if (Math.abs(e.clientY - startY) > 5) {
          didDrag = true;
        }
        if (didDrag) {
          scrubToPointer(e.clientY);
        }
      });

      const endDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        sideRailNav.classList.remove('is-dragging');
        window.setTimeout(() => {
          didDrag = false;
        }, 0);
      };

      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);

      railLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
          e.stopPropagation();
          if (didDrag) {
            e.preventDefault();
            return;
          }
          const hash = link.getAttribute('href');
          if (!hash || !hash.startsWith('#')) return;
          const dest = document.querySelector<HTMLElement>(hash);
          if (!dest) return;
          e.preventDefault();
          const offset = hash === '#main-focus' ? 0 : -74;
          if (lenisInstance) {
            lenisInstance.scrollTo(dest, { offset });
          } else {
            dest.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
          }
        });
      });
    }
  }

  // 4. Typography & Scroll Choreography (after fonts load)
  const readyPromise = document.fonts?.ready ?? Promise.resolve();
  readyPromise.then(() => {
    setupManifestoScrub(prefersReduced);

    if (!prefersReduced) {
      // Aperture Clip-Path + Image Parallax Frames
      document.querySelectorAll<HTMLElement>('[data-aperture-frame]').forEach((frame) => {
        const img = frame.querySelector('img');
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 4% 10% 4% round 16px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top 92%',
              end: 'top 40%',
              scrub: 0.5,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.07 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top 95%',
                end: 'bottom 25%',
                scrub: 0.6,
              },
            }
          );
        }
      });

      // Staggered architectural groups (Services Bento, Values Matrix, KPI strip, Ledger)
      document.querySelectorAll<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
        if (items.length === 0) return;

        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.085,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle Orbital Rotation on Vision SVG plate
      document.querySelectorAll<HTMLElement>('[data-orbit-spin]').forEach((el) => {
        gsap.to(el, {
          rotation: 48,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }

    ScrollTrigger.refresh();
  });

  // 5. Delegated Pointer Spotlight Tracking for Bento Cards
  if (!prefersReduced && finePointer) {
    document.querySelectorAll<HTMLElement>('.vn-spotlight-card').forEach((card) => {
      let rafId = 0;
      card.addEventListener('pointermove', (e: PointerEvent) => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--pointer-x', `${e.clientX - rect.left}px`);
          card.style.setProperty('--pointer-y', `${e.clientY - rect.top}px`);
          rafId = 0;
        });
      });
    });

    // 6. Clamped Magnetic Pull ([data-magnetic])
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.38, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.38, ease: 'power3.out' });

      el.addEventListener('pointermove', (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const relX = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * 0.14));
        const relY = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * 0.14));
        xTo(relX);
        yTo(relY);
      });

      el.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });

    // 7. Precision Reticle Custom Cursor (#custom-cursor)
    const cursor = document.getElementById('custom-cursor');
    if (cursor) {
      const cx = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power3.out' });
      const cy = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power3.out' });

      window.addEventListener(
        'pointermove',
        (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          cursor.classList.add('is-visible');
          cx(e.clientX);
          cy(e.clientY);

          const hoverInteractive = (e.target as HTMLElement | null)?.closest(
            'a, button, input, textarea, [data-magnetic], .vn-spotlight-card, .vn-parts-row'
          );
          cursor.classList.toggle('is-active', Boolean(hoverInteractive));
        },
        { passive: true }
      );

      document.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-visible');
      });
    }
  }

  // 8. Re-initialize Manifesto Scrub & Hero Split cleanly after ES <-> EN switch
  document.addEventListener('vn:langchange', () => {
    window.requestAnimationFrame(() => {
      runHeroSplitReveal(prefersReduced);
      setupManifestoScrub(prefersReduced);
      ScrollTrigger.refresh();
    });
  });
}
