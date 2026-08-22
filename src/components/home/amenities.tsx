import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { AMENITIES_COPY, AMENITIES_LIST } from "@/data/site";

export function Amenities() {
  return (
    <Section id="amenities" className="bg-forest-dark py-24 text-sand md:py-40">
      <Container>
        <DisplayHeading className="text-7xl text-cream-dark md:text-[12rem]">
          Amenities
        </DisplayHeading>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-sand/80">
          {AMENITIES_COPY}
        </p>
        <div className="mt-16 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES_LIST.map((name, i) => (
            <div key={name} className="border-t border-sand/20 pt-4">
              <p className="font-mono text-xs text-golden">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm uppercase tracking-wider">{name}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
