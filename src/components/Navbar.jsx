import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

const LINKS = [
  { id: 'brew', label: 'Panduan Seduh' },
  { id: 'origins', label: 'Single Origin' },
  { id: 'menu', label: 'Menu Kedai' },
  { id: 'slowbar', label: 'Slow Bar' },
  { id: 'store', label: 'Kedai' },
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
      <path d="M11 13H29L24.5 23.5H15.5L11 13Z" fill="#F2EAE0" />
      <rect x="13" y="25.5" width="14" height="3" rx="1.5" fill="#F2EAE0" />
      <circle cx="20" cy="31" r="1.8" fill="#F2EAE0" />
    </svg>
  );
}

export default function Navbar({ activeView, onSelectView }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleNav = (id) => {
    onSelectView(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-4 sm:px-8 pt-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left Island: Brand Mark */}
          <button
            onClick={() => handleNav('brew')}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#FAF6F0]/85 backdrop-blur-md border border-[#241712]/10 shadow-xs cursor-pointer"
          >
            <DripperLogo className="w-8 h-8" />
            <span className="font-['Syne'] text-lg font-extrabold tracking-tight text-[#241712]">
              kala.
            </span>
          </button>

          {/* Desktop Right Island: 5 Links + Slow Bar Button */}
          <div className="hidden md:flex items-center gap-6 px-5 py-2 rounded-2xl bg-[#FAF6F0]/85 backdrop-blur-md border border-[#241712]/10 shadow-xs">
            <nav className="flex items-center gap-6">
              {LINKS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`relative py-1 text-xs font-semibold transition-colors cursor-pointer ${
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
                  </button>
                );
              })}
            </nav>

            <button
              onClick={() => handleNav('slowbar')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#241712] hover:bg-[#B85838] text-[#F2EAE0] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reservasi Kursi</span>
            </button>
          </div>

          {/* Mobile Hamburger Pill */}
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka sidebar navigasi"
            className="md:hidden p-2.5 rounded-2xl bg-[#FAF6F0]/85 backdrop-blur-md border border-[#241712]/10 text-[#241712] cursor-pointer"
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
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#B85838] text-[#F2EAE0]'
                        : 'text-[#F2EAE0]/85 hover:bg-[#F2EAE0]/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#F2EAE0]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#F2EAE0]/12 space-y-3">
            <button
              onClick={() => handleNav('slowbar')}
              className="w-full py-3 rounded-full bg-[#B85838] text-[#F2EAE0] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservasi Kursi Slow Bar</span>
            </button>
            <p className="text-[11px] text-center text-[#F2EAE0]/50">
              Buka Setiap Hari • 07:00 – 22:00
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
