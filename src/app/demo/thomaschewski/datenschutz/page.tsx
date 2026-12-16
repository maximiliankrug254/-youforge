import type { Metadata } from "next";
import { tc } from "@/components/demo/thomaschewski/content";
import { ThomaschewskiLegal } from "@/components/demo/thomaschewski/ThomaschewskiLegal";

export const metadata: Metadata = {
  title: { absolute: "Datenschutz — Thomaschewski GmbH" },
  robots: { index: false, follow: false },
};

export default function DatenschutzPage() {
  return (
    <ThomaschewskiLegal title="Datenschutz">
      <h2>Verantwortlich</h2>
      <p>
        {tc.name}, {tc.street}, {tc.city}. E-Mail: {tc.email}. Telefon: {tc.phoneDisplay}.
      </p>
      <h2>Diese Seite</h2>
      <p>
        Die Seite hat kein Formular und kein Kundenkonto. Es wird hier kein Profil von Ihnen
        angelegt.
      </p>
      <p>
        Beim Aufruf kann der Server, der die Seite ausliefert, technische Daten speichern, etwa
        die IP-Adresse, Datum und die aufgerufene Adresse. Das dient dem Betrieb der Seite.
      </p>
      <p>
        Wenn Sie anrufen oder eine E-Mail schreiben, verlassen Sie diese Seite. Für diesen Weg
        gilt dann Ihr Mail- oder Telefonanbieter.
      </p>
      <p>Der Link zu Instagram führt zu Meta. Dafür gelten die Hinweise von Meta.</p>
      <h2>Cookies</h2>
      <p>Auf dieser Seite setzen wir keine Cookies für Statistik oder Werbung.</p>
      <h2>Ihre Rechte</h2>
      <p>Auskunft, Berichtigung und Löschung richten Sie an die Adresse oben.</p>
    </ThomaschewskiLegal>
  );
}
