import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Books from "./components/Books";
import Events from "./components/Events";
import Contacts from "./components/Contacts";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f6f1e8] text-[#2f2c28]">
      <Header />
      <Hero />
      <About />
      <Services />
      <Books />
      <Events />
      <Contacts />
      <CTA />
      <Footer />
    </div>
  );
}
export default App;