import { PackageCard } from "@/components/packages/PackageCard";
import { Reveal } from "@/components/ui/Reveal";
import type { MarketPackage } from "@/lib/packages";
import { cn } from "@/lib/cn";

type PackageGridProps = {
  items: MarketPackage[];
  columns?: 2 | 4;
};

export function PackageGrid({ items, columns = 4 }: PackageGridProps) {
  return (
    <div
      className={cn(
        "grid gap-5",
        columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-4",
      )}
    >
      {items.map((item, index) => (
        <Reveal key={item.id} delay={index * 0.06}>
          <PackageCard item={item} />
        </Reveal>
      ))}
    </div>
  );
}
