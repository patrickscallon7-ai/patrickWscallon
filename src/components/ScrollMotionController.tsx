import { useLayoutEffect } from 'react';
import type { RoutePath } from '../utils/router';

/**
 * Coordinates smooth, Meet Bhojani-inspired scroll-driven motion across every page:
 * 1. Staggered progressive reveals on `.reveal-item` elements via IntersectionObserver
 * 2. Continuous GPU-composited parallax (`data-scroll-speed`, `data-scroll-scale`, `data-scroll-x`)
 *    driven from a single rAF scroll loop with zero React re-renders.
 * Strictly honors prefers-reduced-motion.
 */
export function useSiteScrollMotion(route: RoutePath) {
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    const motionTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '[data-scroll-speed], [data-scroll-scale], [data-scroll-x]'
      )
    );

    if (reduced) {
      revealTargets.forEach((el) => {
        el.style.transitionDelay = '0ms';
        el.classList.add('is-visible');
      });
      motionTargets.forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    // Assign restrained staggered delays among siblings so grids/lists cascade naturally
    const parentCounts = new WeakMap<Element, number>();
    revealTargets.forEach((el) => {
      const parent = el.parentElement;
      if (parent) {
        const idx = parentCounts.get(parent) ?? 0;
        parentCounts.set(parent, idx + 1);
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 55, 275)}ms`);
      }
    });

    // Immediately reveal anything already in or above the viewport on route change
    const vh = window.innerHeight || 900;
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.12 && rect.bottom > -120) {
        el.classList.add('is-visible');
      }
    });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
      );
      revealTargets.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          observer?.observe(el);
        }
      });
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // Continuous scroll-linked parallax/scale/drift pass across active route
    let rafId = 0;
    const applyScrollTransforms = () => {
      rafId = 0;
      const viewportH = window.innerHeight || 900;
      const viewportCenter = viewportH * 0.5;
      const mobileFactor = window.innerWidth < 768 ? 0.45 : 1;

      for (const el of revealTargets) {
        if (!el.classList.contains('is-visible')) {
          const r = el.getBoundingClientRect();
          if (r.top < viewportH * 1.05 && r.bottom > -120) {
            el.classList.add('is-visible');
            observer?.unobserve(el);
          }
        }
      }

      if (motionTargets.length === 0) return;

      for (const el of motionTargets) {
        const rect = el.getBoundingClientRect();
        // Skip elements far offscreen to keep scrolling silky at 60fps
        if (rect.bottom < -220 || rect.top > viewportH + 220) continue;

        const elCenter = rect.top + rect.height * 0.5;
        const normalized = Math.max(-1.2, Math.min(1.2, (elCenter - viewportCenter) / viewportH));

        const speedAttr = el.dataset.scrollSpeed;
        const scaleAttr = el.dataset.scrollScale;
        const xAttr = el.dataset.scrollX;

        const parts: string[] = [];
        if (speedAttr) {
          const speed = parseFloat(speedAttr) || 0;
          const yOffset = Math.max(-34, Math.min(34, normalized * speed * 260 * mobileFactor));
          parts.push(`translate3d(0, ${yOffset.toFixed(1)}px, 0)`);
        }
        if (xAttr) {
          const xDrift = parseFloat(xAttr) || 0;
          const xOffset = Math.max(-22, Math.min(22, normalized * xDrift * 120 * mobileFactor));
          parts.push(`translate3d(${xOffset.toFixed(1)}px, 0, 0)`);
        }
        if (scaleAttr === 'true') {
          const closeness = 1 - Math.min(1, Math.abs(normalized));
          const scale = 0.972 + closeness * 0.028;
          parts.push(`scale(${scale.toFixed(4)})`);
        }

        if (parts.length > 0) {
          el.style.transform = parts.join(' ');
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyScrollTransforms);
      }
    };

    applyScrollTransforms();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);
}
