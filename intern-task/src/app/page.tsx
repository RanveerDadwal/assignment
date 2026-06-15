import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import FeaturedCampaigns from "@/components/sections/FeaturedCampaigns";
import FocusAreas from "@/components/sections/FocusAreas";
import GetInvolved from "@/components/sections/GetInvolved";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Timeline from "@/components/sections/Timeline";
import TrustSection from "@/components/sections/TrustSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <FocusAreas />
      <FeaturedCampaigns />
      <Timeline />
      <Testimonials />
      <TrustSection />
      <GetInvolved />
      <Footer />
    </>
  );
}
