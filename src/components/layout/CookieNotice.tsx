"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const COOKIE_NOTICE_KEY = "youforge-cookie-notice";
export const COOKIE_NOTICE_EVENT = "youforge-cookie-dismissed";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(COOKIE_NOTICE_KEY) === "dismissed") {
      window.dispatchEvent(new Event(COOKIE_NOTICE_EVENT));
      return;
    }
    setVisible(true);
  }, []);

  function dismiss() {
    localStorage.setItem(COOKIE_NOTICE_KEY, "dismissed");
    setVisible(false);
    window.dispatchEvent(new Event(COOKIE_NOTICE_EVENT));
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Hinweis zu externen Diensten"
      className="fixed bottom-4 right-4 z-50 w-[min(100%-2rem,22rem)] rounded-xl border border-border bg-background/95 p-3.5 shadow-lg backdrop-blur-sm sm:bottom-5 sm:right-5 sm:p-4"
    >
      <p className="text-sm leading-relaxed text-muted">
        Beim Klick auf{" "}
        <span className="text-foreground">Termin buchen</span> öffnet sich
        Calendly — dort können Cookies gesetzt werden. Details:{" "}
        <Link
          href="/datenschutz"
          className="text-accent underline-offset-2 hover:underline"
        >
          Datenschutz
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent-hover"
      >
        Verstanden
      </button>
    </div>
  );
}
