"use client";

import { useEffect, useRef } from "react";

/**
 * Marks each <article> inside as data-motion="wait", then "run" once it scrolls
 * into view, then "done" so hover effects can take over. Without JavaScript or
 * with reduced motion nothing is marked and everything is simply visible.
 */
export function PlayInView({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiles = ref.current?.querySelectorAll("article") ?? [];
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const tile = target as HTMLElement;
          observer.unobserve(tile);
          tile.dataset.motion = "run";
          // Longer than the slowest entrance (delay plus duration).
          timers.push(window.setTimeout(() => (tile.dataset.motion = "done"), 2600));
        }
      },
      { threshold: 0.35 },
    );

    tiles.forEach((tile) => {
      tile.dataset.motion = "wait";
      observer.observe(tile);
    });

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      tiles.forEach((tile) => delete tile.dataset.motion);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
