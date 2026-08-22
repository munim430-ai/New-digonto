import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { DesignStatements } from "@/components/home/design-statements";
import { Location } from "@/components/home/location";
import { ResidencesPreview } from "@/components/home/residences-preview";
import { BusinessPreview } from "@/components/home/business-preview";
import { YourRoots } from "@/components/home/your-roots";
import { Amenities } from "@/components/home/amenities";
import { ViewFromAbove } from "@/components/home/view-from-above";
import { InstallmentPlan } from "@/components/home/installment-plan";
import { EmiCalculator } from "@/components/home/emi-calculator";
import { Newsletter } from "@/components/home/newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroCarousel />
        <DesignStatements />
        <Location />
        <ResidencesPreview />
        <BusinessPreview />
        <YourRoots />
        <Amenities />
        <ViewFromAbove />
        <InstallmentPlan />
        <EmiCalculator />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
