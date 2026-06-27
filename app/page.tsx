import HeroSection from "@/components/HeroSection";
import DistinctionStrip from "@/components/DistinctionStrip";
import OurStory from "@/components/OurStory";
import SignatureDishes from "@/components/SignatureDishes";
import MenuBanner from "@/components/MenuBanner";
import AmbianSection from "@/components/AmbianSection";
import SetMenuSection from "@/components/SetMenuSection";
import ReviewsSection from "@/components/ReviewsSection";
import ReservationBanner from "@/components/ReservationBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DistinctionStrip />
      <OurStory />
      <SignatureDishes />
      <MenuBanner />
      <AmbianSection />
      <SetMenuSection />
      <ReviewsSection />
      <ReservationBanner />
    </>
  );
}
