import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Membership from "../components/Membership";
import FAQ from "../components/FAQ";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Location from "../components/Location";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Membership />
        <FAQ />
        <Reviews />
        <Contact />
        <Location />
      </main>

      <Footer />
    </>
  );
}

export default Home;