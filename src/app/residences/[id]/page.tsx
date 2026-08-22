import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";
import UnitDetail from "@/components/listings/unit-detail";
import RelatedUnits from "@/components/listings/related-units";
import { SAMPLE_PROPERTIES } from "@/data/properties";

export function generateStaticParams() {
  return SAMPLE_PROPERTIES.map((p) => ({ id: p.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = SAMPLE_PROPERTIES.find((p) => p.id === id);
  if (!property) notFound();

  const features = [
    { label: "Bedrooms", value: String(property.features.bedrooms) },
    { label: "Bathrooms", value: String(property.features.bathrooms) },
    { label: "Area", value: `${property.features.areaSqFt.toLocaleString()} sq.ft` },
    { label: "Parking", value: String(property.features.parkingSpaces) },
    { label: "Floor", value: property.features.floorLevel ?? "—" },
    { label: "Year", value: String(property.features.completionYear) },
  ];

  return (
    <>
      <Header />
      <main>
        <Section className="bg-sand pt-44 pb-24">
          <Container>
            <Link
              href="/residences"
              className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest-dark/60 hover:text-golden"
            >
              <ArrowLeft size={16} />
              All residences
            </Link>
            <div className="grid gap-16 lg:grid-cols-2">
              <UnitDetail property={property} />
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-golden">
                  RESIDENCE {property.id.toUpperCase()}
                </p>
                <DisplayHeading as="h1" className="mt-3 text-4xl text-forest-dark md:text-6xl">
                  {property.title}
                </DisplayHeading>
                <p className="mt-4 text-sm uppercase tracking-widest text-forest-dark/60">
                  {property.tagline}
                </p>
                <p className="mt-6 font-display text-4xl text-golden">{property.formattedPrice}</p>
                <p className="mt-6 leading-relaxed text-forest-dark/80">{property.description}</p>

                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-forest-dark/15 pt-8 sm:grid-cols-3">
                  {features.map((feature) => (
                    <div key={feature.label}>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-forest-dark/50">
                        {feature.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold">{feature.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Amenities</p>
                  <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {property.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-start gap-2 text-sm text-forest-dark/80">
                        <Check size={16} className="mt-0.5 shrink-0 text-golden" />
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex items-center gap-4 rounded-2xl border border-forest-dark/10 bg-cream p-6">
                  <img
                    src={property.agent.avatar}
                    alt={property.agent.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{property.agent.name}</p>
                    <p className="text-xs text-forest-dark/60">{property.agent.title}</p>
                    <p className="mt-1 text-sm text-golden">{property.agent.phone}</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <PillButton label="Submit a request" variant="solid" href="/contact?tab=request" />
                  <PillButton
                    label="Inquire on WhatsApp"
                    variant="outline"
                    href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
                      "Hello New Diganto, I would like to inquire about " + property.title,
                    )}`}
                  />
                </div>
              </div>
            </div>
          </Container>
        </Section>
        <RelatedUnits propertyId={property.id} />
      </main>
      <Footer />
    </>
  );
}
