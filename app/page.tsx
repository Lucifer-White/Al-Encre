import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import './globals.css';
import Maison from "@/components/sections/Maison";
import Couture from "@/components/sections/Couture";
import Memory from "@/components/sections/Memory";
import Ceremony from "@/components/sections/Ceremony";
import SignatureStories from "@/components/sections/SignatureStories";
import Inquiry from "@/components/sections/Inquiry";

export default function Home() {
  return (
    <main
      className="
        min-h-screen
        bg-bg
        text-fg
        transition-colors duration-500
      "
    >
      <Navbar />
      <Hero />
      <Maison />
      <Couture />
      <Ceremony />
      <Memory />
      <SignatureStories />
      <Inquiry />
    </main>
  );
}
