export const RSI = {
  name: "Royal Spirit Ink",
  place: "Bali",
  slug: "royal-spirit-ink",
  instagram: "https://www.instagram.com/royal_spirit_ink/",
  instagramHandle: "@royal_spirit_ink",
  tiktok: "https://www.tiktok.com/@anya.royalspirit.ink",
  catalog: "https://wa.me/c/6281936668711",
  facebook: "https://www.facebook.com/anyatattoo.canggu",
  youtube: "https://www.youtube.com/@anyaroyalspiritink",
  maps: "https://maps.app.goo.gl/mPReaN55YvuY1iuBA",
  phoneDisplay: "+6281936668711",
  phoneTel: "+6281936668711",
  whatsapp: "https://wa.me/6281936668711",
  whatsappText:
    "Hello Royal Spirit Ink, I would like to book a session.",
  address: [
    "Jl. Raya Tumbakbayuh No.12",
    "Tumbak Bayuh, Kec. Mengwi",
    "Kabupaten Badung, Bali 80351",
    "Indonesia",
  ],
  hours: "Daily, 10:00–23:00",
  hoursNote: "As listed on Google.",
  rating: "5.0",
  reviewCount: "32",
} as const;

export function rsiWhatsApp(text = RSI.whatsappText) {
  return `${RSI.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const RSI_IMG = {
  logo: "/demo/royal-spirit-ink/logo-studio.jpg",
  koi: "/demo/royal-spirit-ink/koi.webp",
  mask: "/demo/royal-spirit-ink/mask.webp",
  cover: "/demo/royal-spirit-ink/cover.jpg",
  script: "/demo/royal-spirit-ink/script.webp",
  detail: "/demo/royal-spirit-ink/detail.jpg",
  geometric: "/demo/royal-spirit-ink/geometric.jpg",
  cartoon: "/demo/royal-spirit-ink/cartoon.jpg",
  heroBack: "/demo/royal-spirit-ink/hero-fullback.jpg",
  heroNeedle: "/demo/royal-spirit-ink/hero-needle.jpg",
} as const;
