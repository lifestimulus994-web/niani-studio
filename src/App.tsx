import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Catalog from "./components/Catalog";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Catalog />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
