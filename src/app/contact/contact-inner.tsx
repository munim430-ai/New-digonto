"use client";

import { useSearchParams } from "next/navigation";
import { SITE } from "@/data/site";
import ContactForm, { type ContactTab } from "@/components/forms/contact-form";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";

export default function ContactInner() {
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const initialTab: ContactTab =
    requestedTab === "business" || requestedTab === "callback" ? requestedTab : "request";

  return (
    <Section className="bg-sand pt-44 pb-24">
      <Container className="max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Contact</p>
            <DisplayHeading
              as="h1"
              className="mt-3 text-[16vw] text-forest-dark md:text-[8rem]"
            >
              Contact
            </DisplayHeading>
            <p className="mt-6 leading-relaxed text-forest-dark/80">
              Speak directly with a senior New Diganto advisor about residences, business
              spaces, land investments or a confidential property consultation.
            </p>

            <div className="mt-10 space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
                  Address
                </p>
                <p className="mt-1 text-sm text-forest-dark">{SITE.address}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
                  Phone
                </p>
                <a
                  href={`tel:${SITE.phone}`}
                  className="mt-1 inline-block text-sm text-golden hover:underline"
                >
                  {SITE.phone}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
                  Email
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-1 inline-block text-sm text-golden hover:underline"
                >
                  {SITE.email}
                </a>
              </div>
            </div>

            <div className="mt-10">
              <PillButton
                label="Chat on WhatsApp"
                variant="outline"
                href="https://wa.me/8801941911517"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm initialTab={initialTab} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
