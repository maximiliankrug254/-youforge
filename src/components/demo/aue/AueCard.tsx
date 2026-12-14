"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  AUE,
  AUE_SERVICES,
  AUE_SLOTS,
  formatEur,
  type AueSlotId,
} from "@/components/demo/aue/aue-content";
import { useAueOrder } from "@/components/demo/aue/aue-order";

type Step = "offer" | "form" | "done";

export function AueCard() {
  const { id, service, setId } = useAueOrder();
  const [step, setStep] = useState<Step>("offer");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState<AueSlotId | "">("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; slot?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const baseId = useId();

  useEffect(() => {
    setStep((current) => (current === "done" ? "offer" : current));
  }, [id]);

  useEffect(() => {
    if (step === "form") nameRef.current?.focus();
  }, [step]);

  const chosen = AUE_SLOTS.find((item) => item.id === slot);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Bitte den Namen eintragen.";
    if (phone.replace(/\D/g, "").length < 6) next.phone = "Bitte eine Telefonnummer eintragen.";
    if (!slot) next.slot = "Bitte Vormittag oder Nachmittag wählen.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStep("done");
  }

  return (
    <div
      id="karte"
      className="scroll-mt-32 w-full max-w-md rounded-[1.6rem] bg-[var(--aue-card)] p-5 text-[var(--aue-ink)] shadow-[0_24px_70px_rgba(20,32,28,0.28)] sm:p-6"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--aue-sage)]">
        {service.tag}
      </p>
      <h2 className="aue-display mt-2 text-[clamp(1.85rem,7vw,2.35rem)] leading-[0.95] text-[var(--aue-ink)]">
        {service.name}
      </h2>
      <p className="mt-2 text-[0.98rem] leading-relaxed text-[var(--aue-ink-soft)]">{service.line}</p>
      <p className="mt-4 border-t border-[var(--aue-line)] pt-4">
        <span className="aue-display text-[2.6rem] leading-none text-[var(--aue-sage)]">
          {formatEur(service.price)}
        </span>
        <span className="mt-1 block text-[13px] text-[var(--aue-ink-soft)]">
          {service.minutes} Minuten. Vormittag <span className="whitespace-nowrap">9–12 Uhr</span> oder
          Nachmittag <span className="whitespace-nowrap">15–18 Uhr</span>.
        </span>
      </p>

      {step === "offer" ? (
        <div className="mt-4">
          <div className="grid grid-cols-6 gap-1.5">
            {AUE_SERVICES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === id}
                aria-label={`${item.name}, ${formatEur(item.price)}`}
                onClick={() => setId(item.id)}
                className="min-w-0 text-left"
              >
                <span
                  className={`relative block h-14 overflow-hidden rounded-lg ${
                    item.id === id ? "ring-2 ring-[var(--aue-sage)]" : "ring-1 ring-[var(--aue-line)]"
                  }`}
                >
                  <Image src={item.image} alt="" fill sizes="64px" className={item.fit} />
                </span>
                <span className="mt-1 block text-center text-[10px] leading-tight">{formatEur(item.price)}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep("form")}
            className="mt-4 w-full rounded-full bg-[var(--aue-sage)] px-5 py-3.5 text-[0.95rem] font-medium text-white transition hover:bg-[var(--aue-sage-deep)]"
          >
            Termin anfragen
          </button>
          <p className="mt-3 text-center text-[12px] text-[var(--aue-ink-soft)]">Eine Minute. Kein Konto.</p>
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
              className="mt-1.5 w-full rounded-xl border border-[var(--aue-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--aue-sage)]"
            />
            {errors.name ? (
              <span className="mt-1 block text-[12px] text-[var(--aue-sage-deep)]">{errors.name}</span>
            ) : null}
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
              className="mt-1.5 w-full rounded-xl border border-[var(--aue-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--aue-sage)]"
            />
            {errors.phone ? (
              <span className="mt-1 block text-[12px] text-[var(--aue-sage-deep)]">{errors.phone}</span>
            ) : null}
          </label>
          <fieldset>
            <legend className="text-[13px]">Zeitfenster</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {AUE_SLOTS.map((item) => (
                <label
                  key={item.id}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-sm focus-within:ring-1 focus-within:ring-[var(--aue-sage)] ${
                    slot === item.id
                      ? "border-[var(--aue-sage)] bg-[var(--aue-sage)]/10"
                      : "border-[var(--aue-line)] bg-white"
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
                  <span className="block text-[12px] text-[var(--aue-ink-soft)]">{item.hours}</span>
                </label>
              ))}
            </div>
            {errors.slot ? (
              <span className="mt-1 block text-[12px] text-[var(--aue-sage-deep)]">{errors.slot}</span>
            ) : null}
          </fieldset>
          <label className="block text-[13px]" htmlFor={`${baseId}-note`}>
            Worum es geht, optional
            <input
              id={`${baseId}-note`}
              value={note}
              maxLength={120}
              onChange={(event) => setNote(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--aue-line)] bg-white px-3 py-2.5 text-base outline-none focus:border-[var(--aue-sage)]"
            />
          </label>
          <div className="mt-1 flex items-end justify-between gap-3">
            <p>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-[var(--aue-ink-soft)]">Preis</span>
              <span className="aue-display text-[2rem] leading-none">{formatEur(service.price)}</span>
            </p>
            <button
              type="submit"
              className="rounded-full bg-[var(--aue-sage)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--aue-sage-deep)]"
            >
              Termin vormerken
            </button>
          </div>
          <button
            type="button"
            onClick={() => setStep("offer")}
            className="text-left text-[12px] text-[var(--aue-ink-soft)] underline-offset-2 hover:underline"
          >
            Zurück zur Leistung
          </button>
        </form>
      ) : null}

      {step === "done" && chosen ? (
        <div className="mt-4" role="status">
          <p className="aue-display text-[1.7rem] leading-tight">{chosen.ready}</p>
          <p className="mt-3 text-sm leading-relaxed">
            {name.trim()} · {service.name} · {service.minutes} Minuten · {formatEur(service.price)}
          </p>
          {note.trim() ? <p className="mt-2 text-sm text-[var(--aue-ink-soft)]">{note.trim()}</p> : null}
          <p className="mt-4 text-[13px] leading-relaxed text-[var(--aue-ink-soft)]">{AUE.youforge.pitch}</p>
          <a
            href={AUE.youforge.contact}
            className="mt-3 inline-block text-[12px] uppercase tracking-[0.16em] text-[var(--aue-sage-deep)]"
          >
            Seite wie diese anfragen
          </a>
          <button
            type="button"
            onClick={() => setStep("offer")}
            className="mt-4 block text-[12px] text-[var(--aue-ink-soft)] underline-offset-2 hover:underline"
          >
            Noch einen Termin vormerken
          </button>
        </div>
      ) : null}
    </div>
  );
}
