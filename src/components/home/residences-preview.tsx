import Link from "next/link";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";
import { SAMPLE_PROPERTIES } from "@/data/properties";

export function ResidencesPreview() {
  return (
    <Section className="bg-sand py-24 md:py-40">
      <Container>
        <DisplayHeading className="text-7xl text-golden md:text-[10rem]">
          Residences
        </DisplayHeading>
        <p className="mt-6 max-w-2xl text-forest-dark/80">
          Designed with contemporary living in mind, each residence balances
          functionality, comfort, and aesthetics.
        </p>
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {SAMPLE_PROPERTIES.map((p) => (
            <Link
              key={p.id}
              href={`/residences/${p.id}`}
              className="group block overflow-hidden rounded-2xl border border-forest-dark/10 bg-cream"
            >
              <img
                src={p.images[0]}
                alt={p.title}
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <p className="font-display text-3xl text-golden">
                  {p.formattedPrice}
                </p>
                <p className="mt-2 text-lg font-semibold text-forest-dark">
                  {p.title}
                </p>
                <p className="mt-1 text-xs text-forest-dark/60">
                  {p.location.address}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 border-t border-forest-dark/10 pt-4 text-xs text-forest-dark/70">
                  {p.features.bedrooms > 0 && (
                    <span>{p.features.bedrooms} Beds</span>
                  )}
                  {p.features.bathrooms > 0 && (
                    <span>{p.features.bathrooms} Baths</span>
                  )}
                  <span>{p.features.areaSqFt.toLocaleString()} sq.ft</span>
                  {p.features.floorLevel && <span>{p.features.floorLevel}</span>}
                </div>
                <span className="mt-4 inline-block text-xs uppercase tracking-[0.2em] text-golden transition-colors hover:text-forest-dark">
                  See more
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12">
          <PillButton
            label="Explore all residences"
            variant="solid"
            href="/residences"
          />
        </div>
      </Container>
    </Section>
  );
}
