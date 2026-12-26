import { markets } from "@/lib/content";

export function MarketMarquee() {
  const items = [...markets, ...markets];

  return (
    <section className="border-y border-navy/8 bg-white/50 py-4" aria-label="Markets covered">
      <div className="overflow-hidden">
        <div className="marquee-track gap-8 px-4">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-8 text-sm font-semibold tracking-[0.18em] text-navy/70 uppercase"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
