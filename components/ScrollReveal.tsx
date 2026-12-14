"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Every animation for one [data-reveal] element, held on its first frame. */
function prepare(element: HTMLElement) {
  const hold = (
    target: Element,
    frames: Keyframe[],
    duration: number,
    offset = 0,
  ) => {
    const animation = target.animate(frames, {
      duration,
      delay: offset,
      easing: EASE,
      fill: "both",
    });
    animation.pause();
    return { animation, offset };
  };

  // Content comes into focus where it already sits; nothing slides.
  const parts = [
    hold(
      element,
      [
        { opacity: 0, filter: "blur(8px)" },
        { opacity: 1, filter: "blur(0)" },
      ],
      800,
    ),
  ];
  // Photos settle inside their frames.
  if (element.dataset.reveal === "media") {
    element.querySelectorAll("img").forEach((image) => {
      parts.push(
        hold(image, [{ transform: "scale(1.07)" }, { transform: "scale(1)" }], 1400),
      );
    });
  }
  // Line drawings trace themselves: shapes marked with pathLength="1".
  element.querySelectorAll("[pathLength]").forEach((shape) => {
    parts.push(
      hold(
        shape,
        [
          { strokeDasharray: "1", strokeDashoffset: "1" },
          { strokeDasharray: "1", strokeDashoffset: "0" },
        ],
        1300,
        200,
      ),
    );
  });
  return parts;
}

/**
 * Reveals [data-reveal] elements as they scroll into view. Only elements still
 * below the screen are ever hidden, so nothing flashes on load. It animates
 * without touching the markup, which keeps it safe while React is hydrating.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const held = new Map<Element, ReturnType<typeof prepare>>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            observer.unobserve(target);
            const delay = Math.min(i, 5) * 90;
            held.get(target)?.forEach(({ animation, offset }) => {
              animation.effect?.updateTiming({ delay: delay + offset });
              // Cancelling afterwards leaves the element with its own styles.
              animation.onfinish = () => animation.cancel();
              animation.play();
            });
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        return;
      }
      held.set(element, prepare(element));
      observer.observe(element);
    });

    const showAll = () => {
      observer.disconnect();
      held.forEach((parts) =>
        parts.forEach(({ animation }) => animation.cancel()),
      );
    };
    // Printing must not leave unscrolled content blank.
    window.addEventListener("beforeprint", showAll);

    return () => {
      window.removeEventListener("beforeprint", showAll);
      showAll();
    };
  }, [pathname]);

  return null;
}
