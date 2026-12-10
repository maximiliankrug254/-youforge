"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  LINDE,
  LINDE_BOUQUETS,
  LINDE_SLOTS,
  formatEur,
  type LindeSlotId,
} from "@/components/demo/linde/linde-content";
import { useLindeOrder } from "@/components/demo/linde/linde-order";

type Step = "offer" | "form" | "done";

const qtyLabel = (n: number) => (n === 1 ? "1 Strauß" : `${n} Sträuße`);

export function LindeCard() {
  const { id, bouquet, setId } = useLindeOrder();
  const [step, setStep] = useState<Step>("offer");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState<LindeSlotId | "">("");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; slot?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const baseId = useId();

  useEffect(() => {
    setQty(1);
    setStep((current) => (current === "done" ? "offer" : current));
  }, [id]);

  useEffect(() => {
    if (step === "form") nameRef.current?.focus();
  }, [step]);

  const chosen = LINDE_SLOTS.find((item) => item.id === slot);
  const total = formatEur(qty * bouquet.price);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Bitte den Namen eintragen.";
    if (phone.replace(/\D/g, "").length < 6) next.phone = "Bitte eine Telefonnummer eintragen.";
    if (!slot) next.slot = "Bitte Mo–Fr oder Samstag wählen.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStep("done");
  }

  return (
    <div
      id="strauss"
      className="scroll-mt-24 w-full max-w-md rounded-[1.6rem] bg-[var(--linde-card)] p-5 text-[var(--linde-ink)] shadow-[0_24px_70px_rgba(40,24,20,0.28)] sm:p-6"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--linde-blush)]">
        {bouquet.tag}
      </p>
      <h2 className="linde-display mt-2 text-[2.4rem] leading-none text-[var(--linde-ink)]">
        {bouquet.name}
      </h2>
      <p className="mt-2 text-[0.98rem] leading-relaxed text-[var(--linde-ink-soft)]">{bouquet.line}</p>
      <p className="mt-4 border-t border-[var(--linde-line)] pt-4">
        <span className="linde-display text-[2.6rem] leading-none text-[var(--linde-blush)]">
          {formatEur(bouquet.price)}
        </span>
        <span className="mt-1 block text-[13px] text-[var(--linde-ink-soft)]">
          Abholung Mo–Fr 14–18 Uhr oder Samstag 9–13 Uhr.
        </span>
      </p>

      {step === "offer" ? (
        <div className="mt-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {LINDE_BOUQUETS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === id}
                aria-label={`${item.name}, ${formatEur(item.price)}`}
                onClick={() => setId(item.id)}
                className="w-[4.4rem] shrink-0 text-left"
              >
                <span
                  className={`relative block h-16 overflow-hidden rounded-xl ${
                    item.id === id ? "ring-2 ring-[var(--linde-blush)]" : "ring-1 ring-[var(--linde-line)]"
                  }`}
                >
                  <Image src={item.image} alt="" fill sizes="72px" className={item.fit} />
                </span>
                <span className="mt-1 block text-[11px] leading-tight">{formatEur(item.price)}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep("form")}
            className="mt-4 w-full rounded-full bg-[var(--linde-blush)] px-5 py-3.5 text-[0.95rem] font-medium text-white transition hover:bg-[var(--linde-blush-deep)]"
          >
            Zur Abholung vorbestellen
          </button>
          <p className="mt-3 text-center text-[12px] text-[var(--linde-ink-soft)]">Eine Minute. Kein Konto.</p>
        </div>
      ) : null}

      {step === "form" ? (
        <form className="mt-4 flex flex-col gap-3" onSubmit={submit} noValidate>
          <label className="block text-[13px]" htmlFor={`${baseId}-name`}>
            Name
            <input
              ref={nameRef}
              id={`${baseId}-name`}
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              className="mt-1.5 w-full rounded-xl border border-[var(--linde-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--linde-blush)]"
            />
            {errors.name ? <span className="mt-1 block text-[12px] text-[var(--linde-blush-deep)]">{errors.name}</span> : null}
          </label>
          <label className="block text-[13px]" htmlFor={`${baseId}-phone`}>
            Telefon
            <input
              id={`${baseId}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              aria-invalid={errors.phone ? true : undefined}
              className="mt-1.5 w-full rounded-xl border border-[var(--linde-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--linde-blush)]"
            />
            {errors.phone ? <span className="mt-1 block text-[12px] text-[var(--linde-blush-deep)]">{errors.phone}</span> : null}
          </label>
          <fieldset>
            <legend className="text-[13px]">Abholung</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {LINDE_SLOTS.map((item) => (
                <label
                  key={item.id}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-sm focus-within:ring-1 focus-within:ring-[var(--linde-blush)] ${
                    slot === item.id
                      ? "border-[var(--linde-blush)] bg-[var(--linde-blush)]/10"
                      : "border-[var(--linde-line)] bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name={`${baseId}-slot`}
                    value={item.id}
                    checked={slot === item.id}
                    onChange={() => setSlot(item.id)}
                    className="sr-only"
                  />
                  <span className="block font-medium">{item.day}</span>
                  <span className="block text-[12px] text-[var(--linde-ink-soft)]">{item.hours}</span>
                </label>
              ))}
            </div>
            {errors.slot ? <span className="mt-1 block text-[12px] text-[var(--linde-blush-deep)]">{errors.slot}</span> : null}
          </fieldset>
          <label className="block text-[13px]" htmlFor={`${baseId}-qty`}>
            Anzahl
            <select
              id={`${baseId}-qty`}
              value={qty}
              onChange={(event) => setQty(Number(event.target.value))}
              className="mt-1.5 w-full rounded-xl border border-[var(--linde-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--linde-blush)]"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {qtyLabel(n)}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-[13px]" htmlFor={`${baseId}-note`}>
            Grußkarte, optional
            <input
              id={`${baseId}-note`}
              value={note}
              maxLength={80}
              onChange={(event) => setNote(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--linde-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--linde-blush)]"
            />
          </label>
          <div className="mt-1 flex items-end justify-between gap-3">
            <p>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--linde-ink-soft)]">Summe</span>
              <span className="linde-display text-[2rem] leading-none">{total}</span>
            </p>
            <button
              type="submit"
              className="rounded-full bg-[var(--linde-blush)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--linde-blush-deep)]"
            >
              Abholung vormerken
            </button>
          </div>
          <button
            type="button"
            onClick={() => setStep("offer")}
            className="text-left text-[12px] text-[var(--linde-ink-soft)] underline-offset-2 hover:underline"
          >
            Zurück zum Strauß
          </button>
        </form>
      ) : null}

      {step === "done" && chosen ? (
        <div className="mt-4" role="status">
          <p className="linde-display text-[1.7rem] leading-tight">{chosen.ready}</p>
          <p className="mt-3 text-sm leading-relaxed">
            {name.trim()} · {bouquet.name} · {qtyLabel(qty)} · {total}
          </p>
          {note.trim() ? <p className="mt-2 text-sm text-[var(--linde-ink-soft)]">Karte: {note.trim()}</p> : null}
          <p className="mt-4 text-[13px] leading-relaxed text-[var(--linde-ink-soft)]">{LINDE.youforge.pitch}</p>
          <a
            href={LINDE.youforge.contact}
            className="mt-3 inline-block text-[12px] uppercase tracking-[0.16em] text-[var(--linde-blush-deep)]"
          >
            Seite wie diese anfragen
          </a>
          <button
            type="button"
            onClick={() => setStep("offer")}
            className="mt-4 block text-[12px] text-[var(--linde-ink-soft)] underline-offset-2 hover:underline"
          >
            Noch einen Strauß vormerken
          </button>
        </div>
      ) : null}
    </div>
  );
}
