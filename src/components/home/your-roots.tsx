import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";

export function YourRoots() {
  return (
    <Section className="overflow-hidden bg-sand py-24 md:py-40">
      <Container>
        <DisplayHeading className="text-[15vw] text-cream-dark md:text-[15rem]">
          Your Roots
        </DisplayHeading>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-forest-dark/80">
          In New Diganto, each residence is crafted not merely for living, but
          as a space that evolves alongside you.
        </p>
      </Container>
    </Section>
  );
}
