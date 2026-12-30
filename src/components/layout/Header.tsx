"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { navIcons } from "@/lib/nav-icons";
import { navLinks, siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition duration-300",
        scrolled || open ? "py-3" : "py-5",
      )}
    >
      <div className="container-page">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2.5 transition duration-300 sm:px-5",
            scrolled || open
              ? "glass-panel"
              : "border border-transparent bg-white/40",
          )}
        >
          <Link href="/" className="flex items-center gap-3" aria-label={siteConfig.name}>
            <Image
              src="/logo-diamond-mark.png"
              alt={`${siteConfig.name} logo`}
              width={282}
              height={214}
              className="h-10 w-auto"
              preload
            />
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-navy uppercase">
                Prime Market
              </span>
              <span className="block text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
                Solutions
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              const Icon = navIcons[link.href];
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200",
                    active ? "text-white" : "text-navy/75 hover:text-navy",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  ) : null}
                  <span className="relative inline-flex items-center gap-1.5">
                    {Icon ? <Icon size={15} aria-hidden /> : null}
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact" variant="gold">
              Get Started
              <ArrowRight size={15} aria-hidden />
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.nav
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3 rounded-3xl border border-navy/10 bg-[#fffdf8] p-4 shadow-[0_20px_50px_rgba(16,35,61,0.16)] lg:hidden"
              aria-label="Mobile"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = pathname === link.href;
                  const Icon = navIcons[link.href];
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "relative inline-flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200",
                        active ? "text-white" : "text-navy hover:text-navy",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="nav-active-pill-mobile"
                          className="absolute inset-0 rounded-2xl bg-navy"
                          transition={{ duration: 0.35, ease: EASE }}
                        />
                      ) : null}
                      <span className="relative inline-flex items-center gap-3">
                        {Icon ? (
                          <Icon
                            size={17}
                            className={active ? "text-gold" : "text-teal"}
                            aria-hidden
                          />
                        ) : null}
                        {link.label}
                      </span>
                    </Link>
                  );
                })}
                <Button href="/contact" variant="gold" className="mt-2 w-full">
                  Get Started
                  <ArrowRight size={15} aria-hidden />
                </Button>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
