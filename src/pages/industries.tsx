import IndustriesWeServe from "../components/home/IndustriesWeServe";
import FinalCTA from "../components/home/FinalCTA";

export default function IndustriesPage() {
  return (
    <main>
      <IndustriesWeServe showExploreLinks={false} />
      <FinalCTA />
    </main>
  );
}