import Navbar from "@/components/Navbar";
import HeroSequence from "@/components/HeroSequence";
import MarqueeStrip from "@/components/MarqueeStrip";
import MenuSection from "@/components/MenuSection";
import StorySection from "@/components/StorySection";
import GallerySection from "@/components/GallerySection";
import VisitFooter from "@/components/VisitFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip">
      <Navbar />
      <HeroSequence />
      <MarqueeStrip />
      <MenuSection />
      <StorySection />
      <GallerySection />
      <VisitFooter />
    </main>
  );
}
