import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-navy text-white hover:bg-navy-deep shadow-[0_10px_30px_rgba(16,35,61,0.18)]",
  gold: "bg-gold text-navy hover:bg-[#d4b15c] shadow-[0_10px_30px_rgba(198,161,74,0.28)]",
  teal: "bg-teal text-white hover:bg-teal-dark shadow-[0_10px_30px_rgba(26,155,144,0.24)]",
  ghost:
    "bg-transparent text-navy border border-navy/15 hover:border-navy/30 hover:bg-white/70",
  light:
    "bg-white text-navy hover:bg-cream border border-white/40",
} as const;

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function Button({
  href,
  children,
  className,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    className,
  );

  if (href) {
    const external = href.startsWith("http");
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noreferrer">
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
