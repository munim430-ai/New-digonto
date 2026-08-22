"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Section className="bg-forest-dark py-24 text-sand md:py-40">
      <Container className="max-w-3xl">
        <DisplayHeading className="text-5xl text-cream-dark md:text-8xl">
          Join the world of New Diganto.
        </DisplayHeading>
        {submitted ? (
          <div className="mt-12">
            <CheckCircle2 className="size-12 text-golden" />
            <DisplayHeading
              as="p"
              className="mt-4 text-4xl text-cream-dark md:text-6xl"
            >
              Thank You.
            </DisplayHeading>
            <p className="mt-2 text-sand/80">
              Welcome to the world of New Diganto — private insights are on
              their way.
            </p>
          </div>
        ) : (
          <form
            className="mt-12 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (e.currentTarget.checkValidity()) {
                setSubmitted(true);
              }
            }}
          >
            <div>
              <label
                htmlFor="newsletter-first-name"
                className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-sand/60"
              >
                First name*
              </label>
              <input
                id="newsletter-first-name"
                type="text"
                required
                placeholder="First name"
                className="w-full border-b border-sand/30 bg-transparent py-3 text-sand outline-none placeholder:text-sand/40 focus:border-golden"
              />
            </div>
            <div>
              <label
                htmlFor="newsletter-last-name"
                className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-sand/60"
              >
                Last name*
              </label>
              <input
                id="newsletter-last-name"
                type="text"
                required
                placeholder="Last name"
                className="w-full border-b border-sand/30 bg-transparent py-3 text-sand outline-none placeholder:text-sand/40 focus:border-golden"
              />
            </div>
            <div>
              <label
                htmlFor="newsletter-email"
                className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-sand/60"
              >
                Email*
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border-b border-sand/30 bg-transparent py-3 text-sand outline-none placeholder:text-sand/40 focus:border-golden"
              />
            </div>
            <div className="flex items-start gap-3 text-xs text-sand/70">
              <input
                id="newsletter-consent"
                type="checkbox"
                required
                className="mt-0.5 accent-golden"
              />
              <label htmlFor="newsletter-consent">
                I consent to my information being collected in accordance with
                the New Diganto{" "}
                <Link href="/privacy-policy" className="underline hover:text-golden">
                  privacy policy
                </Link>
              </label>
            </div>
            <PillButton label="Let's begin" variant="lightOutline" type="submit" />
          </form>
        )}
      </Container>
    </Section>
  );
}
