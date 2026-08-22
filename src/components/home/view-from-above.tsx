import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { Monogram } from "@/components/site/monogram";
import { NEIGHBORHOODS } from "@/data/properties";

export function ViewFromAbove() {
  return (
    <Section className="relative h-[80vh] overflow-hidden">
      <img
        src={NEIGHBORHOODS[0].image.replace("w=800", "w=2400")}
        alt={`${NEIGHBORHOODS[0].name} viewed from above`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-forest-dark/30" />
      <Monogram className="absolute right-10 top-10 size-16 text-golden md:size-24" />
      <div className="absolute inset-0 flex flex-col justify-end pb-20">
        <Container>
          <DisplayHeading className="text-6xl text-sand md:text-[9rem]">
            View From Above
          </DisplayHeading>
        </Container>
      </div>
    </Section>
  );
}
