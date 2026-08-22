import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/site/section";
import { NAV_ITEMS, SITE, SOCIALS } from "@/data/site";
import { NEIGHBORHOODS } from "@/data/properties";

const backdropImage = NEIGHBORHOODS[0].image.replace("w=800", "w=2000");
const telHref = "tel:" + SITE.phone.replace(/[^\d+]/g, "");

/**
 * Shared site footer — full-bleed image backdrop, brand / navigation /
 * contact columns, legal disclaimer and bottom bar. Server-safe.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <img
        src={backdropImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-forest-dark/90" />

      <Container className="relative z-10 py-24 text-sand">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <img
              src="/logo.png"
              alt="New Diganto Logo"
              className="h-10 w-auto object-contain"
            />
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xl font-bold tracking-tight">
                NEW DIGONTO
              </span>
              <span className="rounded-full border border-golden/40 px-2 py-0.5 text-xs text-golden">
                {SITE.bengaliName}
              </span>
            </div>
            <p className="mt-3 text-sm text-sand/70">{SITE.tagline}</p>
            <ul className="mt-6 space-y-2 text-sm text-sand/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-golden" aria-hidden="true" />
                <span>{SITE.address}</span>
              </li>
              <li>
                <a
                  href={telHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-cream-dark"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-golden" aria-hidden="true" />
                  <span>{SITE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-cream-dark"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-golden" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-sand/60">
              Navigation
            </h2>
            <ul className="mt-6 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors hover:text-cream-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-sand/60">
              Contact
            </h2>
            <div className="mt-6 space-y-2 text-sm">
              <p>
                <a
                  href={telHref}
                  className="transition-colors hover:text-cream-dark"
                >
                  {SITE.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-cream-dark"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="rounded-full border border-sand/30 px-4 py-2 text-xs uppercase tracking-widest transition-colors hover:bg-sand/10"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-sand/10 pt-8 text-xs leading-relaxed text-sand/60">
          Information on this website is for general guidance only. Renderings
          and imagery are indicative; minor deviations may occur upon
          completion. Pricing and availability are subject to change without
          notice.
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-sand/50 sm:flex-row">
          <p>©2026 New Diganto Real Estate Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="font-display text-sm uppercase tracking-widest text-sand/80">
              New Diganto
            </span>
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-cream-dark"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
