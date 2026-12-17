"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { tc, tcApplyDemo, tcRoles } from "@/components/demo/thomaschewski/content";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function BewerbungDialog({ open, onClose }: Props) {
  const titleId = useId();
  const noteId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>('input[name="name"]')?.focus();
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setSent(false);
      setError("");
    }
  }, [open]);

  if (!open) return null;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    if (!name || !email || !phone || !role) {
      setError("Bitte Name, E-Mail, Telefon und Stelle eintragen.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Bitte eine gültige E-Mail-Adresse eintragen.");
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#07090c]/72 p-0 sm:p-6" onClick={onClose}>
      <div className="flex min-h-full items-end justify-center sm:items-center">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="flex max-h-[100svh] w-full max-w-xl flex-col bg-[#f4f7f8] text-[#14181c] shadow-[0_24px_80px_rgba(7,9,12,0.35)] sm:max-h-[min(92svh,880px)]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="h-[3px] shrink-0 bg-[var(--tc-red)]" />
          <div className="flex items-start justify-between gap-4 border-b border-[#14181c]/10 px-5 py-4 sm:px-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--tc-sky-deep)]">Bewerbung</p>
              <h2 id={titleId} className="mt-1 text-2xl font-semibold tracking-tight">
                Jetzt bewerben
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 shrink-0 place-items-center border border-[#14181c]/15 text-xl leading-none"
              aria-label="Schließen"
            >
              ×
            </button>
          </div>

          {sent ? (
            <div className="px-5 py-8 sm:px-6">
              <p className="text-lg font-semibold">So sieht die Bestätigung aus.</p>
              <p className="mt-3 text-base leading-relaxed text-[#14181c]/75">
                In dieser Vorführung wurde nichts verschickt. Auf der echten Seite geht die Bewerbung an {tc.jobsEmail}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 inline-flex min-h-12 items-center bg-[var(--tc-sky)] px-5 text-sm font-semibold text-[#041018]"
              >
                Schließen
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6" noValidate>
              <p id={noteId} className="border border-[var(--tc-red)]/30 bg-white px-3 py-2 text-sm leading-relaxed text-[#14181c]/80">
                {tcApplyDemo.note}
              </p>
              <div className="mt-5 grid gap-4">
                <label className="grid gap-1.5 text-sm font-medium">
                  Name
                  <input
                    name="name"
                    autoComplete="name"
                    className="min-h-12 border border-[#14181c]/15 bg-white px-3 text-base font-normal outline-none focus:border-[var(--tc-sky-deep)]"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  E-Mail
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="min-h-12 border border-[#14181c]/15 bg-white px-3 text-base font-normal outline-none focus:border-[var(--tc-sky-deep)]"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Telefon
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="min-h-12 border border-[#14181c]/15 bg-white px-3 text-base font-normal outline-none focus:border-[var(--tc-sky-deep)]"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Stelle
                  <select
                    name="role"
                    defaultValue=""
                    className="min-h-12 border border-[#14181c]/15 bg-white px-3 text-base font-normal outline-none focus:border-[var(--tc-sky-deep)]"
                  >
                    <option value="">Bitte wählen</option>
                    {tcRoles.map((role) => (
                      <option key={role}>{role}</option>
                    ))}
                  </select>
                </label>
              </div>

              <fieldset className="mt-8">
                <legend className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--tc-sky-deep)]">
                  Zum Ankreuzen
                </legend>
                <ul className="mt-3 border-t border-[#14181c]/12">
                  {tcApplyDemo.checks.map((item) => (
                    <li key={item} className="border-b border-[#14181c]/12">
                      <label className="flex min-h-12 items-center gap-3 py-2 text-base">
                        <input name="check" value={item} type="checkbox" className="h-5 w-5 accent-[var(--tc-sky-deep)]" />
                        {item}
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>

              <fieldset className="mt-8 grid gap-4">
                <legend className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--tc-sky-deep)]">
                  Offene Fragen
                </legend>
                {tcApplyDemo.opens.map((question, index) => (
                  <label key={question} className="mt-3 grid gap-1.5 text-sm font-medium">
                    {question}
                    <textarea
                      name={`open-${index}`}
                      rows={3}
                      className="border border-[#14181c]/15 bg-white px-3 py-2 text-base font-normal outline-none focus:border-[var(--tc-sky-deep)]"
                    />
                  </label>
                ))}
              </fieldset>

              {error ? (
                <p className="mt-4 text-sm font-medium text-[var(--tc-red)]" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 items-center bg-[var(--tc-sky)] px-5 text-sm font-semibold text-[#041018]"
              >
                Bewerbung abschicken
              </button>
              <p className="mt-3 text-sm leading-relaxed text-[#14181c]/60">
                In dieser Vorführung werden keine Angaben gespeichert.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
