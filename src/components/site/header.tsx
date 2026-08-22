"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { PillButton } from "@/components/site/pill-button";
import MenuOverlay from "@/components/site/menu-overlay";

/**
 * Shared site header — fixed floating glass pill with hamburger menu,
 * centered logo and Inquire CTA. Floats above page content; adds no
 * layout height.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the menu overlay is open.
  useEffect(() => {
    if (!open) {
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed left-1/2 top-6 z-50 flex w-[calc(100%-3rem)] max-w-[1280px] -translate-x-1/2 items-center justify-between rounded-full bg-forest-dark/80 px-5 py-3 text-sand backdrop-blur-lg md:px-8">
        {/* Menu toggle — two bars that morph into an X */}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-sand transition-colors hover:text-cream-dark"
        >
          <span className="flex flex-col space-y-1.5" aria-hidden="true">
            <span
              className={cn(
                "block h-px w-5 bg-sand transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-5 bg-sand transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </span>
          Menu
        </button>

        {/* Centered logo — white card backing keeps it visible on the dark glass pill */}
        <Link
          href="/"
          aria-label="New Diganto — home"
          className="absolute left-1/2 -translate-x-1/2"
        >
          <span className="block rounded-xl bg-white p-1.5 shadow-md shadow-forest-dark/30 transition-transform duration-300 hover:scale-105">
            <img
              src="/logo.png"
              alt="New Diganto Logo"
              className="h-12 w-auto object-contain md:h-14"
            />
          </span>
        </Link>

        {/* Inquire CTA */}
        <PillButton
          label="Inquire"
          variant="lightOutline"
          href="/contact"
          className="hidden px-6 py-2.5 sm:inline-flex"
        />
      </header>

      {open ? <MenuOverlay onClose={() => setOpen(false)} /> : null}
    </>
  );
}
