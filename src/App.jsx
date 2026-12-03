import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OriginExplorer from './components/OriginExplorer';
import CoffeeMenuBoard from './components/CoffeeMenuBoard';
import SlowBarSection from './components/SlowBarSection';
import Footer from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState('brew');

  return (
    <div className="min-h-dvh bg-[#F2EAE0] text-[#241712] flex flex-col overflow-x-clip">
      <Navbar activeView={activeView} onSelectView={setActiveView} />
      <main className="flex-1 flex items-center justify-center py-4">
        <div key={activeView} className="w-full animate-page">
          {activeView === 'brew' && <Hero onNavigate={setActiveView} />}
          {activeView === 'origins' && <OriginExplorer />}
          {activeView === 'menu' && <CoffeeMenuBoard />}
          {activeView === 'slowbar' && <SlowBarSection />}
          {activeView === 'store' && <Footer />}
        </div>
      </main>
      <footer className="shrink-0 py-3.5 px-6 text-center text-[11px] text-[#241712]/55">
        © 2026 Kala Roastery. All rights reserved.
      </footer>
    </div>
  );
}
