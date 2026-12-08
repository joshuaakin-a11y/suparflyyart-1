"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ComponentProps, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { LightWash } from "./LightWash";

/** How long the warm light takes to cover the screen, ms. */
const WASH_MS = 650;

type WarmLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * A link that leaves through the site's warm light (--sunset): the light rises
 * over the page, then the next page opens under it and lifts (LightLift /
 * SceneReveal). A real <a>, so keyboard, middle-click and "open in new tab"
 * still work; only a plain click is turned into the transition.
 *
 * The light is portalled to <body>, because a link inside a moving scene layer
 * (a transformed ancestor) would otherwise trap a `position: fixed` child.
 */
export function WarmLink({ href, onClick, ...rest }: WarmLinkProps) {
  const router = useRouter();
  const reduced = usePrefersReducedMotion();
  const [leaving, setLeaving] = useState(false);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || reduced) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!leaving) setLeaving(true);
  };

  return (
    <>
      <Link href={href} onClick={handleClick} {...rest} />
      {leaving &&
        createPortal(
          <LightWash durationMs={WASH_MS} tone="bg-sunset" onComplete={() => router.push(href)} />,
          document.body,
        )}
    </>
  );
}
