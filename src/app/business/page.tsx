import { Check } from "lucide-react";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";
import { SAMPLE_PROPERTIES, NEIGHBORHOODS } from "@/data/properties";
import { BUSINESS_SUMMARY } from "@/data/site";

export default function BusinessPage() {
  const commercial = SAMPLE_PROPERTIES.find((p) => p.purpose === "commercial")!;

  const highlights = [
    { label: "Area", value: `${commercial.features.areaSqFt.toLocaleString()} sq.ft` },
    { label: "Floor", value: commercial.features.floorLevel ?? "—" },
    { label: "Parking", value: String(commercial.features.parkingSpaces) },
    { label: "Bathrooms", value: String(commercial.features.bathrooms) },
  ];

  return (
    <>
      <Header />
      <main>
        <Section className="bg-forest-dark pt-44 pb-24 text-sand">
          <Container>
            <p className="text-xs uppercase tracking-[0.2em] text-sand/60">Business spaces</p>
            <DisplayHeading as="h1" className="mt-4 text-[16vw] text-cream-dark md:text-[10rem]">
              Business Spaces
            </DisplayHeading>
            <p className="mt-6 max-w-2xl text-sand/80">{BUSINESS_SUMMARY.intro}</p>
          </Container>
        </Section>

        <Section className="bg-cream py-24">
          <Container>
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <img
                src={commercial.images[0]}
                alt={commercial.title}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-golden">
                  Flagship office floor
                </p>
                <DisplayHeading as="h2" className="mt-3 text-4xl text-forest-dark md:text-6xl">
                  {commercial.title}
                </DisplayHeading>
                <p className="mt-4 font-display text-3xl text-golden">{commercial.formattedPrice}</p>
                <p className="mt-2 text-sm uppercase tracking-widest text-forest-dark/60">
                  {commercial.tagline}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-forest-dark/15 pt-6 text-sm">
                  {highlights.map((highlight) => (
                    <div key={highlight.label}>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
                        {highlight.label}
                      </p>
                      <p className="mt-1 font-semibold">{highlight.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {commercial.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-start gap-2 text-sm text-forest-dark/80"
                    >
                      <Check size={16} className="mt-0.5 shrink-0 text-golden" />
                      {amenity}
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <PillButton label="Inquire" variant="solid" href="/contact?tab=business" />
                  <PillButton
                    label="View details"
                    variant="outline"
                    href={`/residences/${commercial.id}`}
                  />
                </div>
              </div>
            </div>
          </Container>
        </Section>

        <Section className="bg-sand py-20">
          <Container>
            <div className="grid gap-10 sm:grid-cols-3">
              {BUSINESS_SUMMARY.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-6xl text-golden">{stat.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-forest-dark/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="bg-forest-dark py-24 text-sand">
          <Container>
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-golden">
                  Favourite rituals and culinary experiences
                </p>
                <DisplayHeading as="h2" className="mt-4 text-4xl text-cream-dark md:text-6xl">
                  {"Gulshan's finest, steps from your office."}
                </DisplayHeading>
                <p className="mt-6 leading-relaxed text-sand/80">
                  {"From lakeside cafés to diplomatic-zone fine dining, New Diganto business spaces sit at the centre of Dhaka's most connected culinary and corporate corridor."}
                </p>
              </div>
              <img
                src={NEIGHBORHOODS[0].image.replace("w=800", "w=1200")}
                alt="Gulshan"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
