import Nav from "@/components/Nav";
import Hero from "@/sections/Hero";
import Practice from "@/sections/Practice";
import { KathakPanel, MusicPanel, YogaPanel } from "@/sections/Disciplines";
import Story from "@/sections/Story";
import Founder from "@/sections/Founder";
import Faculty from "@/sections/Faculty";
import Philosophy from "@/sections/Philosophy";
import Events from "@/sections/Events";
import Gallery from "@/sections/Gallery";
import Voices from "@/sections/Voices";
import Locations from "@/sections/Locations";
import Enquire from "@/sections/Enquire";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Practice />
        <KathakPanel />
        <MusicPanel />
        <YogaPanel />
        <Story />
        <Founder />
        <Faculty />
        <Philosophy />
        <Events />
        <Gallery />
        <Voices />
        <Locations />
        <Enquire />
      </main>
      <Footer />
    </>
  );
}
