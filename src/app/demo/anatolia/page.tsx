import { notFound } from "next/navigation";

/** Kunden-Demo offline — Route liefert 404 */
export const dynamic = "force-dynamic";

export default function AnatoliaOfflinePage() {
  notFound();
}
