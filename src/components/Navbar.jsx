import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

const LINKS = [
  { id: 'brew', label: 'Panduan Seduh', href: '#brew' },
  { id: 'origins', label: 'Single Origin', href: '#origins' },
  { id: 'menu', label: 'Menu Kedai', href: '#menu' },
  { id: 'slowbar', label: 'Slow Bar', href: '#slowbar' },
];

function DripperLogo({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#B85838" />
      <path
        d="M11 13H29L24.5 23.5H15.5L11 13Z"
        fill="#F2EAE0"
      />
      <rect x="13" y="25.5" width="14" height="3" rx="1.5" fill="#F2EAE0" />
      <circle cx="20" cy="31" r="1.8" fill="#F2EAE0" />
    </svg>
  );
}

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('brew');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const triggerY = 180;
      let current = LINKS[0].id;
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = link.id;
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = LINKS[LINKS.length - 1].id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const glassStyle = scrolled
    ? 'bg-[#F2EAE0]/45 backdrop-blur-md border border-[#241712]/12 opacity-70 hover:opacity-100 hover:bg-[#F2EAE0]/95 hover:border-[#241712]/20 hover:shadow-lg'
    : 'bg-[#FAF6F0]/85 border border-[#241712]/10 shadow-xs';

  return (
    <>
      <header className="sticky top-0 z-40 px-4 sm:px-8 pt-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left Island: Brand Mark */}
          <a
            href="#"
            className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl transition-all duration-300 ${glassStyle}`}
          >
            <DripperLogo className="w-8 h-8" />
            <span className="font-['Syne'] text-lg font-extrabold tracking-tight text-[#241712]">
              kala.
            </span>
          </a>

          {/* Desktop Right Island: Links + Slow Bar Booking Anchor */}
          <div
            className={`hidden md:flex items-center gap-6 px-5 py-2 rounded-2xl transition-all duration-300 ${glassStyle}`}
          >
            <nav className="flex items-center gap-6">
              {LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-[#B85838]'
                        : 'text-[#241712]/70 hover:text-[#B85838]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#B85838] transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <a
              href="#slowbar"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#241712] hover:bg-[#B85838] text-[#F2EAE0] text-xs font-semibold transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reservasi Kursi</span>
            </a>
          </div>

          {/* Mobile Hamburger Pill */}
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka sidebar navigasi"
            className={`md:hidden p-2.5 rounded-2xl text-[#241712] transition-all duration-300 cursor-pointer ${glassStyle}`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Dark Espresso Slide-Out Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          sidebarOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setSidebarOpen(false)}
          className="absolute inset-0 bg-[#241712]/50 backdrop-blur-xs"
        />

        <aside
          className={`absolute top-2 bottom-2 left-2 w-72 max-w-[82vw] bg-[#241712] text-[#F2EAE0] rounded-3xl shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-[110%]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#F2EAE0]/12">
              <div className="flex items-center gap-2.5">
                <DripperLogo className="w-8 h-8" />
                <span className="font-['Syne'] text-lg font-extrabold text-[#F2EAE0]">
                  kala.
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup navigasi"
                className="p-2 rounded-full bg-[#F2EAE0]/10 text-[#F2EAE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#B85838] text-[#F2EAE0]'
                        : 'text-[#F2EAE0]/85 hover:bg-[#F2EAE0]/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#F2EAE0]" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#F2EAE0]/12 space-y-3">
            <a
              href="#slowbar"
              onClick={() => setSidebarOpen(false)}
              className="w-full py-3 rounded-full bg-[#B85838] text-[#F2EAE0] text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservasi Kursi Slow Bar</span>
            </a>
            <p className="text-[11px] text-center text-[#F2EAE0]/50">
              Buka Setiap Hari • 07:00 – 22:00
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
