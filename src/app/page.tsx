import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Brands from "@/components/Brands";
import Luxury from "@/components/Luxury";
import Attractions from "@/components/Attractions";
import Events from "@/components/Events";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Stats />
      <Brands />
      <Luxury />
      <Attractions />
      <Events />
      <Footer />
    </div>
  );
}
