"use client";

import type { FormEvent } from "react";
import { COLLAB_OFFERS } from "@/data/story/collaborations";
import { mailto } from "@/lib/site/contact";

const BUDGETS = ["Under $1k", "$1–5k", "$5–15k", "$15k+", "Not sure"];

const label = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-denim/75";

/**
 * Collaboration enquiry. Until a booking backend exists, sending opens the
 * visitor's email app with every field written out, addressed to the studio
 * (CONTACT_EMAIL) — and the form says so.
 */
export function BookingForm() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    const type = get("type");
    const optional = (key: string, title: string) => (get(key) ? [`${title}: ${get(key)}`] : []);
    const body = [
      `Name: ${name}`,
      `Email: ${get("email")}`,
      ...optional("organisation", "Organisation"),
      `Type: ${type}`,
      ...optional("date", "Date"),
      ...optional("location", "Location"),
      ...optional("budget", "Budget"),
      "",
      get("message"),
    ].join("\n");
    window.location.href = mailto(`Collaboration: ${type} — ${name}`, body);
  };

  return (
    <form onSubmit={submit} className="grid gap-6 font-ui sm:grid-cols-2">
      <label className="flex flex-col gap-2">
        <span className={label}>Name</span>
        <input name="name" required autoComplete="name" className="art-input" />
      </label>
      <label className="flex flex-col gap-2">
        <span className={label}>Email</span>
        <input name="email" type="email" required autoComplete="email" className="art-input" />
      </label>
      <label className="flex flex-col gap-2">
        <span className={label}>
          Organisation <span className="normal-case tracking-normal text-denim/50">(optional)</span>
        </span>
        <input name="organisation" autoComplete="organization" className="art-input" />
      </label>
      <label className="flex flex-col gap-2">
        <span className={label}>What for</span>
        <select name="type" required defaultValue={COLLAB_OFFERS[0]?.title} className="art-input story-select">
          {COLLAB_OFFERS.map((o) => (
            <option key={o.id}>{o.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className="flex flex-col gap-2">
        <span className={label}>
          Date <span className="normal-case tracking-normal text-denim/50">(optional)</span>
        </span>
        <input name="date" type="date" className="art-input" />
      </label>
      <label className="flex flex-col gap-2">
        <span className={label}>Location</span>
        <input name="location" required className="art-input" />
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={label}>
          Budget <span className="normal-case tracking-normal text-denim/50">(optional)</span>
        </span>
        <select name="budget" defaultValue="" className="art-input story-select">
          <option value="">Choose…</option>
          {BUDGETS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className={label}>Message</span>
        <textarea name="message" required rows={5} className="art-input resize-y" />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" className="art-cta">
          Send enquiry <span aria-hidden="true">→</span>
        </button>
        <p className="text-[0.8rem] text-denim/65">This opens your email with the details filled in.</p>
      </div>
    </form>
  );
}
