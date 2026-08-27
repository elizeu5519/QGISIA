import TopoBackground from "./components/TopoBackground";
import Masthead from "./components/Masthead";
import Simulator from "./components/Simulator";
import Features from "./components/Features";
import Models from "./components/Models";
import Architecture from "./components/Architecture";
import Gallery from "./components/Gallery";
import Install from "./components/Install";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="noise relative min-h-screen overflow-x-clip">
      <TopoBackground />
      <Masthead />
      <main className="relative z-10">
        <Simulator />
        <Features />
        <Models />
        <Architecture />
        <Gallery />
        <Install />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
