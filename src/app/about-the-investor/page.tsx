import { SITE, WHY_CHOOSE_US } from "@/data/site";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";

export default function AboutTheInvestorPage() {
  return (
    <>
      <Header />
      <main>
        <Section className="bg-cream pt-44 pb-24">
          <Container className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">
              About the investor
            </p>
            <DisplayHeading as="h1" className="mt-3 text-[16vw] text-cream-dark md:text-[9rem]">
              New Diganto
            </DisplayHeading>
            <div className="mt-10 max-w-2xl space-y-6 leading-relaxed text-forest-dark/80">
              <p>
                New Diganto Real Estate Ltd. is Bangladesh&apos;s premier real estate advisory
                firm, specialising in verified luxury apartments, penthouses, commercial real
                estate and strategic land investments. From our headquarters in Gulshan 1, we
                represent high-net-worth buyers, diplomats and corporate clients with complete
                confidentiality — pairing boutique advisory with rigorous legal title
                verification.
              </p>
              <p>
                Our portfolio spans Dhaka&apos;s most sought-after addresses: the diplomatic
                luxury of Gulshan, the lakeview residences of Banani, the planned comfort of
                Uttara and the smart-city future of Purbachal. Every listing is verified
                end-to-end before it reaches our clients.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="bg-cream pb-24">
          <Container>
            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
              {SITE.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-4xl text-golden md:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-forest-dark/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="bg-sand py-24">
          <Container className="max-w-6xl">
            <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">
              Our principles
            </p>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-forest-dark/10 bg-cream p-8"
                >
                  <h3 className="font-semibold text-forest-dark">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-dark/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="bg-sand pb-24">
          <Container className="max-w-6xl">
            <div className="flex flex-col items-start gap-10 rounded-2xl bg-forest-dark p-8 text-sand md:flex-row md:items-center md:p-12">
              <img
                src={SITE.agent.avatar}
                alt={SITE.agent.name}
                className="h-24 w-24 rounded-full object-cover"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-golden">Your advisor</p>
                <DisplayHeading as="h2" className="mt-2 text-4xl text-cream-dark md:text-6xl">
                  {SITE.agent.name}
                </DisplayHeading>
                <p className="mt-2 text-sm text-sand/70">{SITE.agent.title}</p>
                <div className="mt-4 space-y-1 text-sm text-sand/80">
                  <p>
                    <a href={`tel:${SITE.phone}`} className="hover:underline">
                      {SITE.phone}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${SITE.email}`} className="hover:underline">
                      {SITE.email}
                    </a>
                  </p>
                </div>
                <PillButton
                  label="Start a conversation"
                  variant="lightOutline"
                  href="/contact"
                  className="mt-6"
                />
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
