import Link from "next/link";
import { Section, Container } from "@/components/site/section";
import { SAMPLE_PROPERTIES } from "@/data/properties";

export default function RelatedUnits({ propertyId }: { propertyId: string }) {
  const related = SAMPLE_PROPERTIES.filter((p) => p.id !== propertyId).slice(0, 3);

  return (
    <Section className="bg-cream py-20">
      <Container>
        <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">More residences</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {related.map((p) => (
            <Link key={p.id} href={`/residences/${p.id}`} className="group block">
              <img
                src={p.images[0]}
                alt={p.title}
                className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <p className="mt-4 font-semibold text-forest-dark">{p.title}</p>
              <p className="mt-1 text-sm text-golden">{p.formattedPrice}</p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
