import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { LindeLenis } from "@/components/demo/linde/LindeLenis";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-linde-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-linde-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Linde — Strauß der Woche | Living Demo",
  description:
    "Living Demo: vierzehn Sträuße von 16,90 € bis 39,90 €, Mo–Fr oder Samstag zur Abholung. Fiktive Marke, gebaut von YouForge.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Linde — Strauß der Woche, 19,90 €",
    description: "Vierzehn Sträuße von 16,90 € bis 39,90 €. Abholung Mo–Fr oder Samstag.",
    images: [{ url: "/demo/linde/ranunkel-shop.jpg", width: 1800, height: 1200 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3e4d4",
};

export default function LindeDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${display.variable} ${sans.variable} linde-demo min-h-dvh bg-[var(--linde-paper)] text-[var(--linde-ink)] antialiased`}
      style={
        {
          "--linde-paper": "#f3e4d4",
          "--linde-card": "#fff6ee",
          "--linde-ink": "#3a2a24",
          "--linde-ink-soft": "#7a5648",
          "--linde-blush": "#c4654a",
          "--linde-blush-deep": "#9a4632",
          "--linde-line": "rgba(90, 48, 32, 0.14)",
        } as React.CSSProperties
      }
    >
      <style>{`
        body:has(.linde-demo) header:not([data-linde-nav]),
        body:has(.linde-demo) footer,
        body:has(.linde-demo) [data-demo-chat-widget] {
          display: none !important;
        }
        .linde-demo {
          font-family: var(--font-linde-sans), system-ui, sans-serif;
          overflow-x: clip;
          hyphens: none;
          overflow-wrap: normal;
          word-break: normal;
        }
        .linde-demo .linde-display {
          font-family: var(--font-linde-display), Georgia, serif;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .linde-demo ::selection {
          background: color-mix(in srgb, var(--linde-blush) 35%, white);
          color: var(--linde-ink);
        }
        .linde-demo :focus-visible {
          outline: 1px solid var(--linde-blush);
          outline-offset: 3px;
        }
        @keyframes linde-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        .linde-marquee { animation: linde-marquee 36s linear infinite; }
        @keyframes linde-rail {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .linde-rail { animation: linde-rail 48s linear infinite; }
        @keyframes linde-drift {
          from { transform: scale(1.08); }
          to { transform: scale(1.16); }
        }
        .linde-drift { animation: linde-drift 18s ease-in-out infinite alternate; }
        @keyframes linde-hero-drift {
          from { transform: scale(1.04); }
          to { transform: scale(1.08); }
        }
        .linde-hero-drift { animation: linde-hero-drift 42s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .linde-marquee,
          .linde-rail,
          .linde-drift,
          .linde-hero-drift { animation: none; }
        }
      `}</style>
      <LindeLenis>{children}</LindeLenis>
    </div>
  );
}
