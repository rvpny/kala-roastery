import { useState } from 'react';
import { ArrowDownRight, Timer, Thermometer, Droplets } from 'lucide-react';
import { BREW_METHODS } from '../data/coffeeData';

export default function Hero({ onNavigate }) {
  const [brewId, setBrewId] = useState(BREW_METHODS[0].id);
  const activeBrew =
    BREW_METHODS.find((b) => b.id === brewId) || BREW_METHODS[0];

  return (
    <section
      id="brew"
      className="py-6 sm:py-8 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Large Photo Editorial Bento */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden min-h-[400px] sm:min-h-[490px] flex flex-col justify-end p-6 sm:p-10 bg-[#241712] shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85"
            alt="Suasana Kala Roastery Slow Bar"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A100C] via-[#1A100C]/65 to-transparent" />

          <div className="relative z-10 max-w-xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#B85838] text-[#F2EAE0] text-[11px] font-semibold uppercase tracking-[0.18em] mb-4">
              Micro-Roastery &amp; Slow Bar • Paket Pro Preview
            </span>

            <h1 className="font-['Syne'] text-3xl sm:text-5xl font-extrabold text-[#F2EAE0] leading-[1.06] mb-4">
              Seduhan Pelan,{' '}
              <span className="font-['Newsreader'] italic font-medium text-[#E5B88B]">
                Rasa Jujur
              </span>{' '}
              Nusantara.
            </h1>

            <p className="text-sm text-[#F2EAE0]/80 leading-relaxed mb-6">
              Setiap minggu kami menyangrai biji arabika dalam jumlah kecil dari
              dataran tinggi Gayo, Flores, dan Toraja. Jelajahi resep, pesan biji
              segar dengan ongkir &amp; payment gateway simulasi, atau reservasi meja.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('katalog')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F2EAE0] hover:bg-[#E5B88B] text-[#241712] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Belanja Katalog Kopi</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('origins')}
                className="px-6 py-3 rounded-full bg-[#F2EAE0]/15 hover:bg-[#F2EAE0]/25 text-[#F2EAE0] text-xs font-semibold backdrop-blur-xs transition-colors cursor-pointer"
              >
                Jelajahi Single Origin
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Brew Recipe Widget + Roasting Tile */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex-1 bg-[#FAF6F0] rounded-3xl p-6 sm:p-7 border border-[#241712]/10 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B85838]">
                  Resep Seduh Barista
                </span>
                <span className="px-3 py-1 rounded-full bg-[#E7DDD0] text-[#241712] text-[11px] font-semibold">
                  Rasio {activeBrew.ratio}
                </span>
              </div>

              <h2 className="font-['Syne'] text-2xl font-bold text-[#241712] mb-4">
                Pilih Metode Seduh
              </h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {BREW_METHODS.map((method) => {
                  const active = method.id === activeBrew.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setBrewId(method.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#241712] text-[#F2EAE0]'
                          : 'bg-[#E7DDD0] text-[#241712]/75 hover:bg-[#d8cbb9]'
                      }`}
                    >
                      {method.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-[#F2EAE0] rounded-2xl p-3">
                  <Droplets className="w-4 h-4 text-[#B85838] mb-1.5" />
                  <div className="text-[10px] text-[#241712]/60 uppercase">
                    Takaran
                  </div>
                  <div className="text-xs font-bold text-[#241712] mt-0.5">
                    {activeBrew.dose}
                  </div>
                </div>
                <div className="bg-[#F2EAE0] rounded-2xl p-3">
                  <Thermometer className="w-4 h-4 text-[#B85838] mb-1.5" />
                  <div className="text-[10px] text-[#241712]/60 uppercase">
                    Air &amp; Suhu
                  </div>
                  <div className="text-xs font-bold text-[#241712] mt-0.5">
                    {activeBrew.water}
                  </div>
                </div>
                <div className="bg-[#F2EAE0] rounded-2xl p-3">
                  <Timer className="w-4 h-4 text-[#B85838] mb-1.5" />
                  <div className="text-[10px] text-[#241712]/60 uppercase">
                    Durasi
                  </div>
                  <div className="text-xs font-bold text-[#241712] mt-0.5">
                    {activeBrew.time}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#E7DDD0]/70 px-4 py-3 text-xs text-[#241712]/80">
                <span className="font-semibold text-[#241712]">Karakter: </span>
                {activeBrew.character}
              </div>
            </div>
          </div>

          <div className="bg-[#B85838] text-[#F2EAE0] rounded-3xl p-6 flex items-center justify-between gap-4 shadow-md">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#F2EAE0]/80 font-semibold mb-1">
                Public Cupping Mingguan
              </div>
              <div className="font-['Newsreader'] italic text-xl sm:text-2xl">
                Setiap Sabtu • 10:00 WIB
              </div>
            </div>
            <button
              onClick={() => onNavigate('slowbar')}
              className="px-4 py-2.5 rounded-full bg-[#F2EAE0] hover:bg-[#241712] text-[#241712] hover:text-[#F2EAE0] text-xs font-bold shrink-0 transition-colors cursor-pointer"
            >
              Daftar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
