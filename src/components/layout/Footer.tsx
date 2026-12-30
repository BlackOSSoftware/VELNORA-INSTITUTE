import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { legalIcons, navIcons } from "@/lib/nav-icons";
import { legalLinks, navLinks, siteConfig, whatsappHref } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <div className="h-px gold-line" />
      <Reveal>
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="rounded-2xl bg-white p-2">
              <Image
                src="/logo-diamond-mark.png"
                alt=""
                width={282}
                height={214}
                className="h-9 w-auto"
              />
            </span>
            <span>
              <span className="block text-sm font-extrabold tracking-wide uppercase">
                Prime Market
              </span>
              <span className="block text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
                Solutions
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
            {siteConfig.tagline}
          </p>
          <p className="mt-3 flex max-w-xs items-start gap-2 text-sm leading-6 text-white/70">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden />
            <span>Research and education only. Trading involves risk of loss.</span>
          </p>
        </div>

        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-[0.16em] text-gold uppercase">
            <Compass size={15} aria-hidden />
            Explore
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {navLinks.map((link) => {
              const Icon = navIcons[link.href];
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 transition hover:text-white"
                  >
                    {Icon ? <Icon size={15} className="text-teal" aria-hidden /> : null}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-[0.16em] text-gold uppercase">
            <Scale size={15} aria-hidden />
            Legal
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {legalLinks.map((link) => {
              const Icon = legalIcons[link.href];
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 transition hover:text-white"
                  >
                    {Icon ? <Icon size={15} className="text-teal" aria-hidden /> : null}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-[0.16em] text-gold uppercase">
            <Mail size={15} aria-hidden />
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 text-teal" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            {siteConfig.phone ? (
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-teal" aria-hidden />
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
            ) : null}
            <li className="flex items-start gap-2">
              <MessageCircle size={16} className="mt-0.5 text-teal" aria-hidden />
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Chat with the desk
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-teal" aria-hidden />
              <span>{siteConfig.address}</span>
            </li>
          </ul>
        </div>
      </div>
      </Reveal>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs leading-5 text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.legalName}. All rights reserved.</p>
          <p className="inline-flex items-start gap-2">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-teal" aria-hidden />
            Educational research only. Nothing on this site is financial advice or a
            guarantee of results.
          </p>
        </div>
      </div>
    </footer>
  );
}
