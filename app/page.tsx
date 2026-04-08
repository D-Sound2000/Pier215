import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import ChefSpotlight from "@/components/sections/ChefSpotlight";
import SignatureDishes from "@/components/sections/SignatureDishes";
import GalleryRow from "@/components/sections/GalleryRow";
import Ambiance from "@/components/sections/Ambiance";
import StatsBanner from "@/components/sections/StatsBanner";
import Reservations from "@/components/sections/Reservations";
import OrderOnline from "@/components/sections/OrderOnline";
import Reviews from "@/components/sections/Reviews";
import HoursLocation from "@/components/sections/HoursLocation";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="relative z-10">
      <Navbar />
      <Hero />
      <Philosophy />
      <ChefSpotlight />
      <SignatureDishes />
      <GalleryRow />
      <Ambiance />
      <StatsBanner />
      <Reservations />
      <OrderOnline />
      <Reviews />
      <HoursLocation />
      <Footer />
    </div>
  );
}
