import AboutUs from "./components/homepage/AboutUs";
import Background from "./components/homepage/Background";
import Clients from "./components/homepage/Clients";
import Footer from "./components/homepage/Footer";
import Header from "./components/homepage/Header";
// import Hero from "./components/homepage/Hero";
import Hero2 from "./components/homepage/Hero2";
import HeroSection from "./components/homepage/Main";
import OurServices from "./components/homepage/OurServices";
import OurSolutions from "./components/homepage/OurSolutions";
import Partners from "./components/homepage/Partners";
import Resources from "./components/homepage/Resources";
import ScrollIndicator from "./components/homepage/ScrollIndicator";
import dynamic from "next/dynamic";

// const Hero = dynamic(() => import("./components/homepage/Hero"), { ssr: false });



export default function StarSecHomepage() {
  return (
    <div className="min-h-screen bg-white"> {/* Background for the reveal area */}
      
      {/* This <main> tag wraps ALL content *except* the footer.
        It has a higher z-index (z-10) and a solid background (bg-white),
        which makes it scroll *over* the sticky footer.
      */}
      <main className="relative z-10 bg-white">
        {/* Hero Section with its own background */}
          <Header />
        <div className="bg-gradient-to-br from-[#1a2561] via-[#243175] to-[#2d3a85] relative overflow-hidden">
          <Background />
          <HeroSection />
          {/* <Hero2 /> */}
          <ScrollIndicator />
        </div>

        {/* The following sections are on the white/light part of the page */}
        <AboutUs />
        
        <OurSolutions />

        <OurServices />

        {/* Dark blue background section */}
        <Resources />

        {/* Light grey background section */}
        <Partners />

        {/* Dark blue Clients section */}
        <Clients />
      </main>

      {/* The Footer is now outside the <main> block.
        It is "sticky" and has a lower z-index (z-5),
        so the <main> content scrolls over it.
      */}
      <Footer />
    </div>
  );
}