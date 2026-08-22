import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";
import { BUSINESS_SUMMARY } from "@/data/site";

export function BusinessPreview() {
  return (
    <Section className="overflow-hidden bg-cream py-24 md:py-40">
      <Container>
        <DisplayHeading className="text-6xl text-cream-dark md:text-[9rem]">
          Office Spaces and Retails
        </DisplayHeading>
        <p className="mt-6 max-w-2xl text-forest-dark/80">
          {BUSINESS_SUMMARY.intro}
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {BUSINESS_SUMMARY.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-5xl text-golden md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-forest-dark/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <PillButton
            label="Explore business spaces"
            variant="outline"
            href="/business"
          />
        </div>
      </Container>
    </Section>
  );
}
