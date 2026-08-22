"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { Container } from "@/components/site/section";
import { NAV_ITEMS, SITE } from "@/data/site";

const telHref = "tel:" + SITE.phone.replace(/[^\d+]/g, "");

/**
 * Full-screen dark menu overlay rendered by the shared header.
 * Closes via the X button or by activating any nav link.
 */
export default function MenuOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-forest-dark/95 text-sand backdrop-blur-lg">
      <Container className="flex justify-end pt-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="text-sand transition-colors hover:text-cream-dark"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </Container>

      <Container className="pb-24">
        <nav aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="block border-b border-sand/10 py-4 font-display text-4xl uppercase transition-colors hover:text-cream-dark md:text-6xl"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 space-y-1 text-sm text-sand/70">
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
          <p>{SITE.address}</p>
        </div>
      </Container>
    </div>
  );
}
