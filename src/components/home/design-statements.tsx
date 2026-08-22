import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, Container } from "@/components/site/section";
import { DESIGN_STATEMENTS } from "@/data/site";

export function DesignStatements() {
  return (
    <Section className="bg-cream py-24 md:py-40">
      <Container className="max-w-6xl">
        <p className="mb-16 text-xs uppercase tracking-[0.2em] text-forest-dark/60">
          New Diganto Design
        </p>
        {DESIGN_STATEMENTS.map((item, i) => (
          <div key={item.text} className="border-t border-forest-dark/15 py-10">
            <p
              className={`max-w-3xl font-display leading-tight text-forest-dark ${
                i === 2 ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl"
              }`}
            >
              {item.text}
            </p>
            <Link
              href={item.href}
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-golden transition-colors hover:text-forest-dark"
            >
              {item.cta}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ))}
      </Container>
    </Section>
  );
}
