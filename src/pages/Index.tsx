import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ColorExplorer from "@/components/ColorExplorer";
import RoomVisualizer from "@/components/RoomVisualizer";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

const Index = () => {
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ColorExplorer onColorSelect={setSelectedColor} />
      <RoomVisualizer selectedColor={selectedColor} />
      <ServicesSection />
      <StatsSection />
      <QuoteForm />
      <Footer />
    </div>
  );
};

export default Index;
