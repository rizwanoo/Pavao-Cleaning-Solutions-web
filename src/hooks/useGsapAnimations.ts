import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapScrollAnimations(containerRef: RefObject<HTMLElement | null>, routeKey: string) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero elements gentle stagger on entrance (starts immediately visible if near top, animates smoothly)
      const heroItems = el.querySelectorAll('[data-gsap="hero"]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Scroll-triggered reveal sections
      const revealItems = el.querySelectorAll('[data-gsap="reveal"]');
      revealItems.forEach((item) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle parallax on designated photography frames
      const parallaxItems = el.querySelectorAll('[data-gsap="parallax"]');
      parallaxItems.forEach((item) => {
        gsap.fromTo(
          item,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef, routeKey]);
}
