import AboutHero from "../components/about/AboutHero";
import AboutProfile from "../components/about/AboutProfile";
import AboutMissionVision from "../components/about/AboutMissionVision";
import AboutCoreValues from "../components/about/AboutCoreValues";
import FinalCTA from "../components/home/FinalCTA";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutProfile />
      <AboutMissionVision />
      <AboutCoreValues />
       <FinalCTA />
    </main>
  );
}