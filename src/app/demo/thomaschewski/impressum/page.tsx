import type { Metadata } from "next";
import { tc } from "@/components/demo/thomaschewski/content";
import { ThomaschewskiLegal } from "@/components/demo/thomaschewski/ThomaschewskiLegal";

export const metadata: Metadata = {
  title: { absolute: "Impressum — Thomaschewski GmbH" },
  robots: { index: false, follow: false },
};

export default function ImpressumPage() {
  return (
    <ThomaschewskiLegal title="Impressum">
      <h2>Anbieter</h2>
      <p>
        {tc.name}
        <br />
        {tc.street}
        <br />
        {tc.city}
        <br />
        Deutschland
      </p>
      <h2>Vertreten durch</h2>
      <p>Geschäftsführer: {tc.directors}</p>
      <h2>Kontakt</h2>
      <p>
        Telefon: {tc.phoneDisplay}
        <br />
        E-Mail: {tc.email}
      </p>
      <h2>Register</h2>
      <p>{tc.register}</p>
      <h2>Hinweis</h2>
      <p>
        Adresse, Geschäftsführung und Registernummer stehen so im Handelsregister. Eine
        Umsatzsteuer-Identifikationsnummer ist hier noch nicht eingetragen. Dies ist ein Entwurf.
      </p>
    </ThomaschewskiLegal>
  );
}
