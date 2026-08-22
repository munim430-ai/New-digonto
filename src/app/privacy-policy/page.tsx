import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";

const SECTIONS = [
  {
    title: "Data Controller",
    body: "New Diganto Real Estate Ltd., Level 12, Crystal Palace, Road 140, Gulshan 1, Dhaka 1212, Bangladesh; email munimm247@gmail.com.",
  },
  {
    title: "Data We Collect",
    body: "Contact details you submit through our forms (name, email, phone, company), newsletter preferences, and limited technical data (browser type, device, pages visited) used for site analytics.",
  },
  {
    title: "How We Use Your Data",
    body: "To respond to enquiries, provide property advisory, send marketing communications you have consented to, and improve our website.",
  },
  {
    title: "Sharing of Data",
    body: "With service providers strictly as needed to operate this website and respond to you; we never sell personal data to third parties.",
  },
  {
    title: "Data Retention",
    body: "For as long as needed for the purposes above, or until you ask us to delete it.",
  },
  {
    title: "Your Rights",
    body: "Access, rectification, deletion, data portability and withdrawal of consent at any time by emailing munimm247@gmail.com.",
  },
  {
    title: "Contact",
    body: "Questions about this policy: munimm247@gmail.com or +880 1941-911517.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <Section className="bg-cream pt-44 pb-24">
          <Container className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Legal</p>
            <DisplayHeading as="h1" className="mt-3 text-4xl text-forest-dark md:text-7xl">
              Privacy Policy
            </DisplayHeading>
            <p className="mt-4 text-xs text-forest-dark/50">
              Effective: August 2026 · Dhaka, Bangladesh
            </p>

            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="mt-12 text-sm font-semibold uppercase tracking-widest text-forest-dark">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-forest-dark/80">{section.body}</p>
              </div>
            ))}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
