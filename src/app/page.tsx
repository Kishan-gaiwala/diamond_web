import Navbar from "@/components/Navbar";
import DiamondPreloader from "@/components/DiamondPreloader";
import HeroSection from "@/components/HeroSection";
import DiamondCraftJourney from "@/components/DiamondCraftJourney";
import HeritageSection from "@/components/HeritageSection";
import CutAnatomySection from "@/components/CutAnatomySection";
import CollectionSection from "@/components/CollectionSection";
import AtelierSection from "@/components/AtelierSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050507] text-[#f5f5f7]">
      <DiamondPreloader />
      <Navbar />
      <HeroSection />
      <DiamondCraftJourney />
      <HeritageSection />
      <CutAnatomySection />
      <CollectionSection />
      <AtelierSection />
    </main>
  );
}
