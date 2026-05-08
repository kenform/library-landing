import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Books from "./components/Books";
import Events from "./components/Events";
function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f6f1e8] text-[#2f2c28]">
      <Header />
      <Hero />
      <About />
      <Services />
      <Books />
      <Events />
    </div>
  );
}
export default App;