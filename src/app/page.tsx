import Header from "@/components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Collections from "./components/Collections";
import GoldShowcase from "./components/GoldShowcase";
import Story from "./components/Story";
import Catalogue from "@/components/Catalogue";
import Care from "./components/Care";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/ScrollEffects";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <GoldShowcase />
        <Story />
        <Catalogue perCategory={2} />
        <Care />
        <Visit />
        <Faq />
      </main>
      <Footer />
      <SmoothScroll />
      <ScrollEffects />
    </>
  );
}
