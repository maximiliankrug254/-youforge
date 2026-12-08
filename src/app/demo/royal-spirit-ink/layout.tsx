import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { RSI } from "@/components/demo/royal-spirit/rsi-config";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-rsi-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-rsi-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Royal Spirit Ink Bali | Living Demo",
  description:
    "Living demo: Royal Spirit Ink, tattoo studio and body piercing in Tumbak Bayuh, Mengwi, Bali. Built by YouForge from the studio’s public Instagram.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090807",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  name: "Royal Spirit Ink Bali",
  image: "https://you-forge.de/demo/royal-spirit-ink/logo-studio.jpg",
  telephone: RSI.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Raya Tumbakbayuh No.12",
    addressLocality: "Mengwi",
    addressRegion: "Bali",
    postalCode: "80351",
    addressCountry: "ID",
  },
  sameAs: [RSI.instagram, RSI.tiktok, RSI.facebook, RSI.youtube],
  url: RSI.instagram,
};

export default function RoyalSpiritLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rsi-demo ${display.variable} ${sans.variable} min-h-dvh bg-[#090807] text-white antialiased`}
    >
      <style>{`
        body:has(.rsi-demo) header:not([data-rsi-nav]),
        body:has(.rsi-demo) footer,
        body:has(.rsi-demo) [data-demo-chat-widget] {
          display: none !important;
        }
        .rsi-demo {
          font-family: var(--font-rsi-sans), sans-serif;
          overflow-x: clip;
        }
        .rsi-demo .font-rsi-display {
          font-family: var(--font-rsi-display), Georgia, serif;
        }
        .rsi-demo ::selection {
          background: #c6a36a;
          color: #1a140c;
        }
        html.rsi-cursor .rsi-demo,
        html.rsi-cursor .rsi-demo * {
          cursor: none !important;
        }
        .rsi-ring {
          width: 14px;
          height: 14px;
          margin: -7px 0 0 -7px;
          border-radius: 999px;
          border: 1px solid #c6a36a;
          transition: width 0.35s, height 0.35s, margin 0.35s, background 0.35s;
        }
        .rsi-ring.is-hot {
          width: 54px;
          height: 54px;
          margin: -27px 0 0 -27px;
          background: rgba(198, 163, 106, 0.12);
        }
        @keyframes rsi-drift {
          from { transform: scale(1.16) translate3d(0, 0, 0); }
          to { transform: scale(1.04) translate3d(-2.5%, -1.5%, 0); }
        }
        .rsi-drift {
          animation: rsi-drift 14s ease-in-out infinite alternate;
        }
        @keyframes rsi-breathe {
          from { transform: scale(1); }
          to { transform: scale(1.06); }
        }
        .rsi-breathe {
          animation: rsi-breathe 9s ease-in-out infinite alternate;
        }
        @keyframes rsi-marquee {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        .rsi-marquee {
          animation: rsi-marquee 28s linear infinite;
        }
        @keyframes rsi-sheen {
          0%, 62% { transform: translate3d(-130%, 0, 0) skewX(-18deg); }
          100% { transform: translate3d(230%, 0, 0) skewX(-18deg); }
        }
        .rsi-sheen {
          animation: rsi-sheen 7.5s ease-in-out infinite;
        }
        @keyframes rsi-spin {
          to { transform: rotate(360deg); }
        }
        .rsi-spin {
          animation: rsi-spin 16s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .rsi-drift, .rsi-breathe, .rsi-marquee, .rsi-sheen, .rsi-spin { animation: none; }
          html.rsi-cursor, html.rsi-cursor * { cursor: auto !important; }
        }
      `}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </div>
  );
}
