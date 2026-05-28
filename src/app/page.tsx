import Hero from "@/components/home/Hero";
import ServiceCards from "@/components/home/ServiceCards";
import PortfolioGrid from "@/components/home/PortfolioGrid";
import AboutTeaser from "@/components/home/AboutTeaser";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <PortfolioGrid />
      <AboutTeaser />
      <ContactCTA />
    </>
  );
}
