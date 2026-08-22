import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { LOCATION_COPY, WHATS_AROUND } from "@/data/site";

type AroundPlace = {
  name: string;
  walkMin?: number;
  driveMin: number;
};

const PLACES: AroundPlace[] = WHATS_AROUND;

export function Location() {
  return (
    <Section id="location" className="bg-cream pb-24 md:pb-40">
      <Container>
        <DisplayHeading className="text-7xl text-cream-dark md:text-[12rem]">
          Location
        </DisplayHeading>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-forest-dark/80 md:text-lg">
          {LOCATION_COPY}
        </p>
        <div className="mt-16">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-forest-dark/60">
            What&apos;s around
          </p>
          <div className="grid gap-px border border-forest-dark/10 bg-forest-dark/10 sm:grid-cols-2 lg:grid-cols-3">
            {PLACES.map((place) => (
              <div key={place.name} className="bg-cream p-6">
                <p className="font-semibold text-forest-dark">{place.name}</p>
                <p className="mt-1 text-sm text-forest-dark/60">
                  {place.walkMin !== undefined
                    ? `${place.walkMin} / ${place.driveMin} min`
                    : `${place.driveMin} min drive`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
