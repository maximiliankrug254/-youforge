import { ANA_CONTACT } from "@/components/demo/strassen-galabau/ana-contact";

type AnaLogoProps = {
  className?: string;
  height?: number;
  priority?: boolean;
};

export function AnaLogo({ className = "", height = 44 }: AnaLogoProps) {
  return (
    <span
      className={`inline-flex flex-col justify-center leading-none ${className}`}
      style={{ minHeight: height }}
      aria-hidden
    >
      <span className="font-ana-display text-[1.15rem] font-semibold tracking-[-0.04em] text-[var(--ana-ink)] sm:text-[1.35rem]">
        {ANA_CONTACT.short}
      </span>
      <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ana-muted)] sm:text-[10px]">
        {ANA_CONTACT.navSubtitle}
      </span>
    </span>
  );
}
