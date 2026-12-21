import type { Metadata } from "next";
import { AaLegal } from "@/components/demo/stelzer/AaLegal";
import { AA_AGB } from "@/components/demo/stelzer/aa-legal";

export const metadata: Metadata = {
  title: "AGB | A1 Dachwelt",
  robots: { index: false, follow: false },
};

export default function AgbPage() {
  return <AaLegal title="AGB" blocks={AA_AGB} />;
}
