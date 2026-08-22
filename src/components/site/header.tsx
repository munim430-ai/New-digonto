"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { PillButton } from "@/components/site/pill-button";
import MenuOverlay from "@/components/site/menu-overlay";

type Language = "english" | "bangla";

/**
 * Shared site header — fixed floating glass pill with hamburger menu,
 * centered logo, Inquire CTA and an ENG/বাংলা language toggle.
 * Floats above page content; adds no layout height.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Language>("english");
  const [showLangNote, setShowLangNote] = useState(false);
  const langNoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  // Clear any pending language-note timeout on unmount.
  useEffect(() => {
    return () => {
      if (langNoteTimer.current !== null) {
        clearTimeout(langNoteTimer.current);
      }
    };
  }, []);

  function selectEnglish() {
    setLang("english");
    setShowLangNote(false);
    if (langNoteTimer.current !== null) {
      clearTimeout(langNoteTimer.current);
      langNoteTimer.current = null;
    }
  }

  function selectBangla() {
    setLang("bangla");
    setShowLangNote(true);
    if (langNoteTimer.current !== null) {
      clearTimeout(langNoteTimer.current);
    }
    langNoteTimer.current = setTimeout(() => {
      setShowLangNote(false);
      langNoteTimer.current = null;
    }, 2500);
  }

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

        {/* Centered logo */}
        <Link
          href="/"
          aria-label="New Diganto — home"
          className="absolute left-1/2 -translate-x-1/2"
        >
          <img
            src="/logo.png"
            alt="New Diganto Logo"
            className="h-9 w-auto object-contain md:h-11"
          />
        </Link>

        {/* Inquire CTA + language toggle */}
        <div className="flex items-center gap-4">
          <PillButton
            label="Inquire"
            variant="lightOutline"
            href="/contact"
            className="hidden px-6 py-2.5 sm:inline-flex"
          />
          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={selectEnglish}
              aria-pressed={lang === "english"}
              className={cn(
                "text-[11px] uppercase tracking-widest transition-colors",
                lang === "english"
                  ? "text-sand"
                  : "text-sand/50 hover:text-sand",
              )}
            >
              ENG
            </button>
            <span className="h-3 w-px bg-sand/30" aria-hidden="true" />
            <button
              type="button"
              onClick={selectBangla}
              aria-pressed={lang === "bangla"}
              className={cn(
                "text-[11px] uppercase tracking-widest transition-colors",
                lang === "bangla"
                  ? "text-sand"
                  : "text-sand/50 hover:text-sand",
              )}
            >
              বাংলা
            </button>
            {showLangNote ? (
              <div
                role="status"
                className="absolute right-0 top-full mt-2 w-64 rounded-md border border-sand/20 bg-forest-dark px-3 py-2 text-xs text-sand"
              >
                বাংলা সংস্করণ শীঘ্রই আসছে — Bengali version coming soon
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {open ? <MenuOverlay onClose={() => setOpen(false)} /> : null}
    </>
  );
}
