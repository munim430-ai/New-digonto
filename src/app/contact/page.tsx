import { Suspense } from "react";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import ContactInner from "./contact-inner";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={null}>
          <ContactInner />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
