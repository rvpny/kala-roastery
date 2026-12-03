import { MapPin, Clock, Phone, Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <section id="footer" className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-4">
      <div className="relative w-full bg-[#E7DDD0] text-[#241712] rounded-3xl overflow-hidden border border-[#241712]/10 shadow-md">
        {/* Subtle Cafe Background Image (faint atmospheric shadow) */}
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#E7DDD0]/90 via-[#E7DDD0]/75 to-[#E7DDD0]/85 pointer-events-none" />

        <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF6F0]/85 text-[#B85838] text-[11px] font-bold uppercase tracking-[0.18em]">
              <Coffee className="w-3.5 h-3.5" />
              <span>Kunjungi Kedai Kami</span>
            </span>

            <div className="font-['Syne'] text-3xl sm:text-4xl font-extrabold tracking-tight text-[#241712]">
              KALA{' '}
              <span className="font-['Newsreader'] italic font-medium text-[#B85838]">
                roastery
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#241712]/75 leading-relaxed max-w-md">
              Kedai kopi seduh manual &amp; ruang sangrai skala kecil di Kemang
              Timur. Tempat berhenti sejenak menikmati aroma kopi segar yang
              disangrai tiap minggu.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#FAF6F0]/80 backdrop-blur-xs rounded-2xl p-6 space-y-3 border border-[#241712]/10">
              <div className="text-xs uppercase tracking-[0.18em] text-[#B85838] font-bold">
                Kedai &amp; Jam Seduh
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#241712]/85">
                <MapPin className="w-4 h-4 text-[#B85838] shrink-0 mt-0.5" />
                <span>Jl. Kemang Timur No. 42, Jakarta Selatan</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#241712]/85">
                <Clock className="w-4 h-4 text-[#B85838] shrink-0 mt-0.5" />
                <span>Setiap Hari: 07:00 – 22:00 WIB</span>
              </div>
            </div>

            <div className="bg-[#FAF6F0]/80 backdrop-blur-xs rounded-2xl p-6 space-y-3 border border-[#241712]/10">
              <div className="text-xs uppercase tracking-[0.18em] text-[#B85838] font-bold">
                Hubungi Kami
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#241712]/85">
                <Phone className="w-4 h-4 text-[#B85838]" />
                <span>+62 813 8800 2424</span>
              </div>
              <p className="text-xs text-[#241712]/65 leading-relaxed">
                Roasting Schedule: Selasa &amp; Jumat • @kalaroastery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
