import Image from "next/image";
import { AUE_RAIL } from "@/components/demo/aue/aue-content";

export function AueRail() {
  const loop = [...AUE_RAIL, ...AUE_RAIL];

  return (
    <section className="overflow-hidden bg-[#e7efe8] py-14" aria-label="In der Praxis">
      <div className="aue-rail flex w-max gap-4 px-4">
        {loop.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className="relative h-72 w-56 shrink-0 overflow-hidden rounded-[1.3rem] sm:h-80 sm:w-64"
            aria-hidden={index >= AUE_RAIL.length}
          >
            <Image
              src={item.src}
              alt={index >= AUE_RAIL.length ? "" : item.alt}
              fill
              sizes="256px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
