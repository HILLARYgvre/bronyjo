import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useGsapScrollAnimations(enabled = true) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    // Prevent native CSS scroll-smooth from fighting Lenis
    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    // Initialize Lenis smooth scrolling with responsive damping
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (event: MouseEvent) => {
      const targetEl = event.target as HTMLElement | null;
      const anchor = targetEl?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#' || !href.startsWith('#')) return;

      const targetId = href.slice(1);
      if (!targetId) return;

      const destination = document.getElementById(targetId);
      if (!destination) return;

      event.preventDefault();
      const isDesktop = window.innerWidth >= 768;
      lenis.scrollTo(destination, {
        offset: href === '#top' ? 0 : isDesktop ? -80 : -12,
        duration: 1.15,
      });
    };

    document.addEventListener('click', handleAnchorClick);

    // GSAP Timeline & ScrollTrigger Reveals
    const ctx = gsap.context(() => {
      // 1. Hero Entrance (line-by-line + architectural rule + collage card)
      const heroLines = gsap.utils.toArray<HTMLElement>('.gsap-hero-line');
      const heroRules = gsap.utils.toArray<HTMLElement>('.gsap-hero-rule');
      const heroStagger = gsap.utils.toArray<HTMLElement>('.gsap-hero-stagger');
      const heroCard = document.querySelector('.gsap-hero-card');

      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      if (heroLines.length > 0) {
        heroTl.from(heroLines, {
          yPercent: 105,
          opacity: 0,
          duration: 0.78,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        });
      }

      if (heroRules.length > 0) {
        heroTl.from(
          heroRules,
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.75,
            clearProps: 'transform',
          },
          '-=0.45'
        );
      }

      if (heroStagger.length > 0) {
        heroTl.from(
          heroStagger,
          {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      if (heroCard) {
        heroTl.from(
          heroCard,
          {
            y: 34,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }

      // 2. Scroll-triggered section reveals (lines + sequential cards)
      const sections = gsap.utils.toArray<HTMLElement>('[data-gsap-section]');

      sections.forEach((section) => {
        const lines = section.querySelectorAll<HTMLElement>('[data-gsap-line]');
        const rules = section.querySelectorAll<HTMLElement>('[data-gsap-rule]');
        const staggerItems = section.querySelectorAll<HTMLElement>('[data-gsap-stagger]');

        const sectionTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        });

        if (rules.length > 0) {
          sectionTl.from(rules, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.75,
            stagger: 0.08,
            clearProps: 'transform',
          });
        }

        if (lines.length > 0) {
          sectionTl.from(
            lines,
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.72,
              stagger: 0.09,
              clearProps: 'transform,opacity',
            },
            rules.length > 0 ? '-=0.55' : 0
          );
        }

        if (staggerItems.length > 0) {
          sectionTl.from(
            staggerItems,
            {
              y: 28,
              opacity: 0,
              duration: 0.65,
              stagger: 0.11,
              clearProps: 'transform,opacity',
            },
            lines.length > 0 || rules.length > 0 ? '-=0.42' : 0
          );
        }
      });
    });

    // Ensure ScrollTrigger positions match final layout & loaded fonts
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(refreshTimer);
      document.removeEventListener('click', handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, [enabled]);

  const scrollToElement = (element: HTMLElement, offset = -80) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset, duration: 1.0 });
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return { scrollToElement };
}
