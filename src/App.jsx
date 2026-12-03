import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OriginExplorer from './components/OriginExplorer';
import CoffeeMenuBoard from './components/CoffeeMenuBoard';
import SlowBarSection from './components/SlowBarSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F2EAE0] text-[#241712] overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <OriginExplorer />
        <CoffeeMenuBoard />
        <SlowBarSection />
      </main>
      <Footer />
    </div>
  );
}
