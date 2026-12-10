import Image from "next/image";
import { LINDE_RAIL } from "@/components/demo/linde/linde-content";

export function LindeRail() {
  const loop = [...LINDE_RAIL, ...LINDE_RAIL];

  return (
    <section className="overflow-hidden bg-[#f8ecdf] py-14" aria-label="Blumen im Laden">
      <div className="linde-rail flex w-max gap-4 px-4">
        {loop.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className="relative h-72 w-56 shrink-0 overflow-hidden rounded-[1.3rem] sm:h-80 sm:w-64"
            aria-hidden={index >= LINDE_RAIL.length}
          >
            <Image src={item.src} alt={index >= LINDE_RAIL.length ? "" : item.alt} fill sizes="256px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
