"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Product } from "@/lib/commerce/types";
import { formatAmount, formatSize, nextMinimumBid } from "@/lib/art/gallery";
import { mailto } from "@/lib/site/contact";

const SLIDE_MS = 520;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

interface BidPanelProps {
  work: Product | null;
  onClose: () => void;
}

/**
 * Slide-out panel for placing a bid. It keeps the gallery in view behind a
 * warm veil. Until online bidding is connected, sending the form opens the
 * visitor's email app with the bid written out, addressed to the studio —
 * the panel says so plainly.
 *
 * Escape, the close button or a click on the veil closes it; focus moves into
 * the panel when it opens and back to the page when it closes.
 */
export function BidPanel({ work, onClose }: BidPanelProps) {
  // The panel keeps showing the last work while it slides out after `work` clears.
  const [shown, setShown] = useState<Product | null>(work);
  if (work && work !== shown) setShown(work); // adopt a newly opened work during render
  const panelRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Opening: remember where focus was. Closing: slide out (instantly for reduced
  // motion), then unmount and hand focus back.
  useEffect(() => {
    if (work) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      return;
    }
    const panel = panelRef.current;
    const veil = veilRef.current;
    if (!panel || !veil) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : SLIDE_MS * 0.7;
    const out = panel.animate([{ transform: "none" }, { transform: "translateX(100%)" }], {
      duration,
      easing: "cubic-bezier(0.5, 0, 0.75, 0)",
      fill: "forwards",
    });
    veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration, fill: "forwards" });
    out.finished.then(() => setShown(null)).catch(() => undefined);
    returnFocus.current?.focus();
  }, [work]);

  // Slide in once the panel for `shown` is mounted.
  useEffect(() => {
    if (!shown || !work) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      panelRef.current?.animate([{ transform: "translateX(100%)" }, { transform: "none" }], { duration: SLIDE_MS, easing: EASE });
      veilRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: SLIDE_MS });
    }
    amountRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown, work, onClose]);

  const art = shown?.artwork;
  const auction = art?.auction;
  if (!shown || !art || !auction) return null;

  const minimum = nextMinimumBid(auction);
  const image = shown.images[0];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const amount = Number(data.get("amount"));
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = `Bid: ${shown.name} — ${formatAmount(amount)}`;
    const body = [
      `I'd like to bid ${formatAmount(amount)} on "${shown.name}" (${art.medium}, ${formatSize(art.widthCm, art.heightCm)}).`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
    ].join("\n");
    window.location.href = mailto(subject, body);
  };

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <div ref={veilRef} className="absolute inset-0 bg-denim/30 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-sunset text-denim shadow-[-20px_0_60px_-20px_rgb(45_56_112/0.35)]"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between border-b border-denim/20 px-7 py-5">
          <p className="font-ui text-[0.7rem] font-medium uppercase tracking-[0.3em] text-denim/70">Place a bid</p>
          <button
            type="button"
            onClick={onClose}
            className="-m-2 p-2 font-ui text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-opacity hover:opacity-60"
          >
            Close
          </button>
        </div>

        <div className="px-7 py-8">
          {image && (
            <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-wall">
              <Image src={image.src} alt="" fill sizes="28rem" className="object-contain p-6" />
            </div>
          )}
          <h2 id={titleId} className="font-display text-[1.8rem] font-normal leading-tight">
            {shown.name}
          </h2>
          <p className="mt-2 font-ui text-[0.9rem] text-denim/75">
            {art.medium} <span aria-hidden="true">·</span> {formatSize(art.widthCm, art.heightCm)}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-denim/20 py-5 font-ui">
            <div>
              <dt className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-denim/65">
                {auction.currentBid != null ? "Current bid" : "Opening bid"}
              </dt>
              <dd className="mt-1 text-[1.05rem] font-medium">{formatAmount(auction.currentBid ?? auction.startingBid)}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-denim/65">Bids so far</dt>
              <dd className="mt-1 text-[1.05rem] font-medium">{auction.bids}</dd>
            </div>
          </dl>

          <form onSubmit={submit} className="mt-7 flex flex-col gap-5 font-ui">
            <label className="flex flex-col gap-2">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-denim/75">Your bid (CAD)</span>
              <input
                ref={amountRef}
                name="amount"
                type="number"
                inputMode="numeric"
                required
                min={minimum}
                step={auction.minIncrement}
                defaultValue={minimum}
                className="art-input"
              />
              <span className="text-[0.8rem] text-denim/65">Minimum {formatAmount(minimum)}</span>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-denim/75">Name</span>
              <input name="name" type="text" required autoComplete="name" className="art-input" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-denim/75">Email</span>
              <input name="email" type="email" required autoComplete="email" className="art-input" />
            </label>
            <button type="submit" className="art-cta mt-2">
              Send bid <span aria-hidden="true">→</span>
            </button>
            <p className="text-[0.8rem] leading-relaxed text-denim/65">
              Online bidding is coming soon. For now this opens your email with the bid written out; the studio confirms
              every bid by reply.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
