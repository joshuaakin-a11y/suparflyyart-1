"use client";

import { useEffect, useRef } from "react";

/** How long the light takes to lift once the page is ready, ms. */
const LIFT_MS = 1000;
/** Never hold the light longer than this waiting for images, ms. */
const MAX_WAIT_MS = 1500;

interface LightLiftProps {
  /** Images inside elements matching this selector are awaited before lifting. */
  waitFor?: string;
}

/**
 * The page opens under the site's warm light (--sunset) — the same light the
 * previous page faded into — and lifts once the first images have decoded, so
 * nothing pops in mid-fade. The general-purpose version of SceneReveal.
 */
export function LightLift({ waitFor = "[data-lift-wait]" }: LightLiftProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = ref.current;
    if (!light) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      light.style.opacity = "0";
      return;
    }

    const images = Array.from(document.querySelectorAll<HTMLImageElement>(`${waitFor} img`));
    const ready = Promise.all(
      images.map((img) =>
        (img.complete
          ? Promise.resolve()
          : new Promise<void>((done) => {
              img.addEventListener("load", () => done(), { once: true });
              img.addEventListener("error", () => done(), { once: true });
            })
        ).then(() => img.decode().catch(() => undefined)),
      ),
    );
    const timeout = new Promise((done) => setTimeout(done, MAX_WAIT_MS));

    let cancelled = false;
    let lift: Animation | undefined;
    Promise.race([ready, timeout]).then(() => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (cancelled) return;
        lift = light.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: LIFT_MS,
          easing: "cubic-bezier(0.45, 0, 0.2, 1)",
          fill: "forwards",
        });
      });
    });

    return () => {
      cancelled = true;
      lift?.cancel();
    };
  }, [waitFor]);

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 bg-sunset" />;
}
