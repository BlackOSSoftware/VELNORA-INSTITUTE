import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { formatUsd, type MarketPackage } from "@/lib/packages";

type PackageCardProps = {
  item: MarketPackage;
};

export function PackageCard({ item }: PackageCardProps) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[28px] p-6 transition duration-300 hover:-translate-y-1",
        item.featured
          ? "shimmer bg-navy text-white shadow-[0_24px_60px_rgba(16,35,61,0.22)]"
          : "card-surface",
      )}
    >
      {item.badge ? (
        <span
          className={cn(
            "absolute top-5 right-5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase",
            item.featured ? "bg-gold text-navy" : "bg-teal/10 text-teal-dark",
          )}
        >
          {item.badge}
        </span>
      ) : null}
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.16em] uppercase",
          item.featured ? "text-gold" : "text-teal-dark",
        )}
      >
        {item.duration}
      </p>
      <h3 className={cn("mt-2 text-2xl font-semibold", item.featured ? "text-white" : "text-navy")}>
        {item.name}
      </h3>
      <p className="mt-4 font-display text-4xl">
        {formatUsd(item.price)}
        <span className={cn("ml-2 text-sm font-sans", item.featured ? "text-white/60" : "text-muted")}>
          / {item.period}
        </span>
      </p>
      <p className={cn("mt-3 text-sm leading-6", item.featured ? "text-white/70" : "text-muted")}>
        {item.summary}
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        {item.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check
              size={16}
              className={cn("mt-0.5 shrink-0", item.featured ? "text-gold" : "text-teal")}
            />
            <span className={item.featured ? "text-white/85" : "text-navy/80"}>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        href={`/contact?package=${item.id}`}
        variant={item.featured ? "gold" : "primary"}
        className="mt-8 w-full"
      >
        Enquire now
      </Button>
    </article>
  );
}
