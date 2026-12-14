import type { Metadata, Viewport } from "next";
import { AueLenis } from "@/components/demo/aue/AueLenis";

export const metadata: Metadata = {
  title: "Praxis Aue — Termin | Living Demo",
  description:
    "Living Demo: sechs Termine von 85 € bis 140 €, Osteopathie und Heilpraktiker-Gespräch. Fiktive Praxis, gebaut von YouForge.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Praxis Aue — Ersttermin, 120 €",
    description: "Sechs Termine von 85 € bis 140 €. Vormittag oder Nachmittag.",
    images: [{ url: "/demo/aue/erst.jpg", width: 1800, height: 1200 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3efe6",
};

export default function AueDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="aue-demo min-h-dvh bg-[var(--aue-paper)] text-[var(--aue-ink)] antialiased"
      style={
        {
          "--aue-paper": "#f3efe6",
          "--aue-card": "#faf7f2",
          "--aue-ink": "#24302c",
          "--aue-ink-soft": "#5e6b64",
          "--aue-sage": "#3f6b56",
          "--aue-sage-deep": "#2c4e3f",
          "--aue-line": "rgba(36, 48, 44, 0.14)",
        } as React.CSSProperties
      }
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,500;1,6..72,600&family=Outfit:wght@400;500;600&display=swap"
      />
      <style>{`
        body:has(.aue-demo) header:not([data-aue-nav]),
        body:has(.aue-demo) footer:not([data-aue-footer]),
        body:has(.aue-demo) [data-demo-chat-widget] {
          display: none !important;
        }
        @media (max-width: 639px) {
          body:has(.aue-demo) [data-demo-catalog-return] {
            justify-content: flex-end;
            padding: 14px 12px 0 0;
          }
        }
        .aue-demo {
          --font-aue-sans: Outfit, system-ui, sans-serif;
          --font-aue-display: Newsreader, Georgia, serif;
          font-family: var(--font-aue-sans);
          overflow-x: clip;
          hyphens: none;
          overflow-wrap: normal;
          word-break: normal;
        }
        .aue-demo .aue-display {
          font-family: var(--font-aue-display), Georgia, serif;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .aue-demo ::selection {
          background: color-mix(in srgb, var(--aue-sage) 28%, white);
          color: var(--aue-ink);
        }
        .aue-demo :focus-visible {
          outline: 1px solid var(--aue-sage);
          outline-offset: 3px;
        }
        @keyframes aue-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        .aue-marquee { animation: aue-marquee 26s linear infinite; }
        @keyframes aue-rail {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .aue-rail { animation: aue-rail 36s linear infinite; }
        .aue-grain {
          pointer-events: none;
          position: fixed;
          inset: 0;
          z-index: 55;
          opacity: 0.13;
          mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px 180px;
        }
        @keyframes aue-drift {
          from { transform: scale(1.08); }
          to { transform: scale(1.16); }
        }
        .aue-drift { animation: aue-drift 18s ease-in-out infinite alternate; }
        @keyframes aue-hero-drift {
          from { transform: scale(1.04); }
          to { transform: scale(1.08); }
        }
        .aue-hero-drift { animation: aue-hero-drift 42s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .aue-marquee,
          .aue-rail,
          .aue-drift,
          .aue-hero-drift,
          .aue-grain { animation: none; }
        }
      `}</style>
      <AueLenis>{children}</AueLenis>
    </div>
  );
}
