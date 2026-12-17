import type { Metadata, Viewport } from "next";
import { TcLenis } from "@/components/demo/thomaschewski/TcLenis";

export const metadata: Metadata = {
  title: { absolute: "Thomaschewski GmbH — Tiefbau in Großen-Buseck" },
  description:
    "Thomaschewski GmbH in Großen-Buseck: Straßenbau, Erdbau und Leitungsbau für Städte, Gemeinden und Unternehmen. Familienunternehmen, die GmbH besteht seit 1989.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Thomaschewski GmbH — Tiefbau in Großen-Buseck",
    description:
      "Straßenbau, Erdbau und Leitungsbau für Städte, Gemeinden und Unternehmen.",
    images: [{ url: "/demo/thomaschewski/2024-05.jpg", width: 640, height: 640 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07090c",
};

export default function ThomaschewskiLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tc-demo">
      <link
        href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        html:has(.tc-demo) { scroll-behavior: auto !important; }
        body:has(.tc-demo) header:not([data-tc-nav]),
        body:has(.tc-demo) footer:not([data-tc-foot]),
        body:has(.tc-demo) [data-demo-chat-widget],
        body:has(.tc-demo) nextjs-portal {
          display: none !important;
        }
        .tc-demo {
          --tc-void: #07090c;
          --tc-sky: #00aae4;
          --tc-sky-deep: #0077b3;
          --tc-red: #e30513;
          --tc-ink: #f4f7f8;
          --tc-muted: rgba(244, 247, 248, 0.72);
          --tc-line: rgba(255, 255, 255, 0.14);
          --tc-display: "Clash Display", "Satoshi", sans-serif;
          --tc-sans: "Satoshi", "Segoe UI", sans-serif;
          min-height: 100dvh;
          background: var(--tc-void);
          color: var(--tc-ink);
          font-family: var(--tc-sans);
          font-size: 1.0625rem;
          line-height: 1.45;
          hyphens: none;
          overflow-wrap: normal;
          word-break: normal;
        }
        .tc-demo ::selection {
          background: var(--tc-sky);
          color: #041018;
        }
        .tc-demo :focus-visible {
          outline: 2px solid var(--tc-sky);
          outline-offset: 3px;
        }
        .tc-display { font-family: var(--tc-display); }
        .tc-wrap {
          width: min(90rem, calc(100% - 2.5rem));
          margin-inline: auto;
        }
        @media (min-width: 800px) {
          .tc-wrap { width: min(90rem, calc(100% - 4rem)); }
        }
        .tc-header {
          position: sticky;
          top: 0;
          z-index: 20;
          background: #07090c;
          border-bottom: 3px solid var(--tc-red);
        }
        .tc-header-inner {
          display: flex;
          align-items: center;
          min-height: 4.25rem;
        }
        .tc-legal { padding-block: 2.25rem 3.5rem; }
        .tc-legal h1 {
          margin: 0.8rem 0 1.4rem;
          font-family: var(--tc-display);
          font-size: clamp(2.4rem, 6vw, 4rem);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 0.95;
        }
        .tc-legal h2 {
          margin: 1.7rem 0 0.35rem;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--tc-sky);
        }
        .tc-legal p { margin: 0.25rem 0; max-width: 38rem; color: var(--tc-muted); }
        .tc-back {
          color: var(--tc-ink);
          font-family: var(--tc-display);
          font-size: 1.35rem;
          font-weight: 600;
          letter-spacing: -0.03em;
          text-decoration: none;
        }
        #arbeit, #betrieb, #stellen, #kontakt { scroll-margin-top: 5.5rem; }
      `}</style>
      <TcLenis>{children}</TcLenis>
    </div>
  );
}
