import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterHeight from "@/components/FooterHeight";
import Hero from "@/components/sections/Hero";
import Approach from "@/components/sections/Approach";
import Paths from "@/components/sections/Paths";
import Training from "@/components/sections/Training";
import Sessions from "@/components/sections/Sessions";
import About from "@/components/sections/About";
import Reviews from "@/components/sections/Reviews";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Approach />
        <Paths />
        <Training />
        <Sessions />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FooterHeight />
    </>
  );
}
