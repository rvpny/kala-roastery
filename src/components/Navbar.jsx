import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Calendar,
  ShoppingBag,
  LayoutDashboard,
  Bell,
} from 'lucide-react';

const LINKS = [
  { id: 'brew', label: 'Panduan Seduh' },
  { id: 'origins', label: 'Single Origin' },
  { id: 'menu', label: 'Menu Kedai' },
  { id: 'katalog', label: 'Katalog' },
  { id: 'slowbar', label: 'Slow Bar' },
  { id: 'footer', label: 'Kedai' },
];

export function DripperLogo({ className = 'w-8 h-8' }) {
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

export default function Navbar({
  activeSection,
  onScrollTo,
  cartCount,
  onOpenCart,
  onOpenAdmin,
  latestOrder,
  onOpenTracker,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleNav = (id) => {
    onScrollTo(id);
    setSidebarOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-4 sm:px-8 pt-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Left Island: Brand Mark */}
          <button
            onClick={() => handleNav('brew')}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#FAF6F0]/90 backdrop-blur-md border border-[#241712]/10 shadow-xs cursor-pointer shrink-0"
          >
            <DripperLogo className="w-8 h-8" />
            <span className="font-['Syne'] text-lg font-extrabold tracking-tight text-[#241712]">
              kala.
            </span>
          </button>

          {/* Desktop Right Island */}
          <div className="hidden lg:flex items-center gap-5 px-5 py-2 rounded-2xl bg-[#FAF6F0]/90 backdrop-blur-md border border-[#241712]/10 shadow-xs">
            <nav className="flex items-center gap-5">
              {LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`relative py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#B85838]'
                        : 'text-[#241712]/70 hover:text-[#B85838]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#B85838] transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 scale-x-100'
                          : 'opacity-0 scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="h-5 w-px bg-[#241712]/15" />

            <div className="flex items-center gap-2">
              {latestOrder && (
                <button
                  onClick={onOpenTracker}
                  title="Lihat Status Transaksi"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#4D644B]/12 hover:bg-[#4D644B]/20 text-[#3B4F39] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>{latestOrder.status}</span>
                </button>
              )}

              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#241712]/15 bg-[#F2EAE0] hover:bg-[#E7DDD0] text-[#241712] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#B85838]" />
                <span>Panel Admin</span>
              </button>

              <button
                onClick={onOpenCart}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B85838] hover:bg-[#241712] text-[#F2EAE0] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Keranjang</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#F2EAE0] text-[#241712] text-[10px] font-bold">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenCart}
              aria-label="Buka keranjang belanja"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-[#B85838] text-[#F2EAE0] text-xs font-bold shadow-xs cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{cartCount}</span>
            </button>
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka sidebar navigasi"
              className="p-2.5 rounded-2xl bg-[#FAF6F0]/90 backdrop-blur-md border border-[#241712]/10 text-[#241712] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dark Espresso Slide-Out Sidebar */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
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
                const isActive = activeSection === item.id;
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

          <div className="pt-5 border-t border-[#F2EAE0]/12 space-y-2.5">
            <button
              onClick={() => {
                setSidebarOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-3 rounded-full bg-[#FAF6F0] text-[#241712] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-[#B85838]" />
              <span>Panel Admin (CMS)</span>
            </button>
            <button
              onClick={() => handleNav('slowbar')}
              className="w-full py-3 rounded-full bg-[#B85838] text-[#F2EAE0] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservasi Kursi Slow Bar</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
