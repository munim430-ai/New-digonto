import Link from "next/link";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";
import { PAYMENT_PLAN } from "@/data/site";

export function InstallmentPlan() {
  return (
    <Section className="bg-cream py-24 md:py-40">
      <Container>
        <DisplayHeading className="text-6xl text-golden md:text-[9rem]">
          Installment Plan
        </DisplayHeading>
        <p className="mt-6 max-w-2xl text-forest-dark/80">
          Flexible developer payment plans are available on select residences.
          Speak with our advisors for bespoke schedules.
        </p>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {PAYMENT_PLAN.map((item) => (
            <div key={item.stage}>
              <p className="font-display text-5xl text-forest-dark md:text-6xl">
                {item.percent}
              </p>
              <p className="mt-2 text-sm text-forest-dark/70">{item.stage}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <PillButton label="Calculate your EMI" variant="outline" href="#emi" />
          <Link
            href="/contact"
            className="text-xs uppercase tracking-[0.2em] text-golden transition-colors hover:text-forest-dark"
          >
            Or talk to an advisor
          </Link>
        </div>
      </Container>
    </Section>
  );
}
