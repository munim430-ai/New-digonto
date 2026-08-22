"use client";

import { useMemo, useState } from "react";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";
import Filters from "@/components/listings/filters";
import PropertyCard from "@/components/listings/property-card";
import { SAMPLE_PROPERTIES } from "@/data/properties";

export default function ResidencesPage() {
  const [purpose, setPurpose] = useState<string>("All");
  const [area, setArea] = useState<string>("All");

  const filtered = useMemo(
    () =>
      SAMPLE_PROPERTIES.filter((p) => {
        if (purpose !== "All" && p.purpose !== purpose) return false;
        if (area !== "All" && !p.location.area.toLowerCase().includes(area.toLowerCase())) {
          return false;
        }
        return true;
      }),
    [purpose, area],
  );

  const anyFilterActive = purpose !== "All" || area !== "All";

  const resetFilters = () => {
    setPurpose("All");
    setArea("All");
  };

  return (
    <>
      <Header />
      <main>
        <Section className="bg-cream pt-44 pb-20">
          <Container>
            <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Residences</p>
            <DisplayHeading as="h1" className="mt-4 text-[16vw] text-cream-dark md:text-[10rem]">
              Residences
            </DisplayHeading>
            <p className="mt-6 max-w-2xl text-forest-dark/80">
              Designed with contemporary living in mind, each residence balances functionality,
              comfort, and aesthetics.
            </p>
          </Container>
        </Section>

        <Section className="bg-sand py-16">
          <Container>
            <Filters purpose={purpose} area={area} onPurpose={setPurpose} onArea={setArea} />
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">
                {filtered.length} Results
              </span>
              {anyFilterActive && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs uppercase tracking-[0.2em] text-golden underline-offset-4 hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>
            {filtered.length > 0 ? (
              <div className="grid gap-8 py-12 md:grid-cols-2 xl:grid-cols-3">
                {filtered.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center">
                <p className="text-forest-dark/70">No results for the selected filters.</p>
                <div className="mt-6 flex justify-center">
                  <PillButton label="Reset filters" variant="outline" onClick={resetFilters} />
                </div>
              </div>
            )}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
