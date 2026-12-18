import ServicesHero from "../components/services/ServicesHero";
import ServicesCatalog from "../components/services/ServicesCatalog";
import OurApproach from "../components/home/OurApproach";
import FinalCTA from "../components/home/FinalCTA";

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesCatalog />
          <OurApproach variant="cards" />
          <FinalCTA />
    </main>
  );
}
