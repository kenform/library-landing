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
      <div className="relative bg-[#f6f1e8]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,107,71,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(47,44,40,0.04),transparent_24%)]" />
        <div className="relative">
          <Header />
          <Hero />
        </div>
      </div>
      <main className="relative">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f3e9dc]/50 to-transparent" />
        <div className="relative">
          <section className="bg-[#fbf7f1]">
            <About />
          </section>
          <section className="bg-[#f6f1e8]">
            <Services />
          </section>
          <section className="bg-[#fcf9f4]">
            <Books />
          </section>
          <section className="bg-[#f7f0e6]">
            <Events />
          </section>
          <section className="bg-[#fbf7f1]">
            <Contacts />
          </section>
          <section className="bg-[#f4ebe0]">
            <CTA />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default App;