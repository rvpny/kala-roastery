import { MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="px-4 sm:px-8 pb-6">
      <div className="max-w-7xl mx-auto bg-[#E7DDD0] text-[#241712] rounded-3xl overflow-hidden border border-[#241712]/10">
        <div className="px-6 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#241712]/10">
          <div className="md:col-span-5">
            <div className="font-['Syne'] text-2xl font-extrabold tracking-tight text-[#241712]">
              KALA{' '}
              <span className="font-['Newsreader'] italic font-medium text-[#B85838]">
                roastery
              </span>
            </div>
            <p className="text-sm text-[#241712]/70 mt-3 leading-relaxed max-w-sm">
              Kedai kopi seduh manual &amp; ruang sangrai skala kecil di Kemang
              Timur. Tempat berhenti sejenak menikmati aroma kopi segar.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#241712]/80">
            <div className="text-xs uppercase tracking-[0.18em] text-[#B85838] font-bold mb-2">
              Kedai &amp; Jam Seduh
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B85838] shrink-0 mt-0.5" />
              <span>Jl. Kemang Timur No. 42, Jakarta Selatan</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#B85838] shrink-0 mt-0.5" />
              <span>Setiap Hari: 07:00 – 22:00 WIB</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm text-[#241712]/80">
            <div className="text-xs uppercase tracking-[0.18em] text-[#B85838] font-bold mb-2">
              Hubungi Kami
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#B85838]" />
              <span>+62 813 8800 2424</span>
            </div>
            <div className="text-xs text-[#241712]/60">
              Roasting Schedule: Selasa &amp; Jumat • @kalaroastery
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#241712]/60">
          <span>© 2026 Kala Roastery. All rights reserved.</span>
          <span className="font-['Newsreader'] italic text-sm text-[#B85838]">
            Roasted in small batches
          </span>
        </div>
      </div>
    </footer>
  );
}
