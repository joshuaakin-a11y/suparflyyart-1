"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { GalleryFilter } from "@/lib/art/gallery";

interface FilterMenuProps {
  filters: GalleryFilter[];
  active: string;
  onChange: (id: string) => void;
}

/**
 * Phones: the filter row folds into "All" plus one dropdown holding the other
 * categories. The dropdown's label becomes the chosen category, so the
 * current view is always named. Closes on choice, Escape, or a tap outside;
 * arrow keys move between options.
 */
export function FilterMenu({ filters, active, onChange }: FilterMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const [all, ...others] = filters;
  const current = others.find((f) => f.id === active);

  useEffect(() => {
    if (!open) return;
    // Focus the chosen option (or the first) when the list opens.
    const items = listRef.current?.querySelectorAll<HTMLButtonElement>("button");
    const chosen = Array.from(items ?? []).find((b) => b.getAttribute("aria-pressed") === "true");
    (chosen ?? items?.[0])?.focus();

    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onListKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div ref={rootRef} className="flex items-center gap-6" role="group" aria-label="Filter artworks">
      <button
        type="button"
        aria-pressed={active === all.id}
        onClick={() => choose(all.id)}
        className="art-filter font-ui text-[0.75rem] uppercase tracking-[0.18em] text-denim"
      >
        {all.label}
      </button>

      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
          className="art-filter art-filter-menu font-ui text-[0.75rem] uppercase tracking-[0.18em] text-denim"
          aria-pressed={!!current}
          data-tone={current?.id === "bid" ? "bid" : undefined}
        >
          {current ? current.label : "Categories"}
          <svg viewBox="0 0 10 6" aria-hidden="true" className="art-filter-chevron" data-open={open || undefined}>
            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>

        {open && (
          <ul id={listId} ref={listRef} className="art-filter-list" onKeyDown={onListKey}>
            {others.map((f) => (
              <li key={f.id}>
                <button
                  type="button"
                  aria-pressed={active === f.id}
                  onClick={() => choose(f.id)}
                  className="art-filter-option"
                  data-tone={f.id === "bid" ? "bid" : undefined}
                >
                  {f.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
