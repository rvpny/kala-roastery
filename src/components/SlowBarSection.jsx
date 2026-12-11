import { useState } from 'react';
import { Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { ROAST_SCHEDULE } from '../data/coffeeData';

const SESSIONS = [
  '09:00 • Morning Pour',
  '14:00 • Afternoon Cupping',
  '19:00 • Evening Slow Bar',
];

export default function SlowBarSection({ onReserve }) {
  const [selectedSession, setSelectedSession] = useState(SESSIONS[0]);
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2 Kursi');
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onReserve) {
      onReserve({
        id: 'RSV-' + String(Date.now()).slice(-4),
        name: name || 'Tamu',
        guests,
        session: selectedSession,
        createdAt: 'Baru saja',
      });
    }
    setBooked(true);
  };

  return (
    <section
      id="slowbar"
      className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto scroll-mt-24"
    >
      <div className="bg-[#4D644B] text-[#F2EAE0] rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EAE0]/15 text-[#F2EAE0] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#E5B88B]" />
            <span>Slow Bar &amp; Cupping Table</span>
          </div>

          <h2 className="font-['Syne'] text-3xl sm:text-4xl font-bold leading-tight">
            Duduk di Meja Sangrai &amp; Cicipi Langsung.
          </h2>

          <p className="text-sm text-[#F2EAE0]/80 leading-relaxed max-w-lg">
            Meja Slow Bar kami hanya menampung 6 kursi per sesi agar Anda bisa
            berbincang langsung dengan roaster dan memilih biji sesuai selera.
          </p>

          <div className="space-y-2.5 pt-2">
            {ROAST_SCHEDULE.map((row) => (
              <div
                key={row.day}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#3B4F39] text-xs sm:text-sm"
              >
                <span className="font-bold text-[#F2EAE0]">{row.day}</span>
                <span className="text-[#E5B88B]">{row.batch}</span>
                <span className="px-3 py-1 rounded-full bg-[#F2EAE0]/15 text-xs">
                  {row.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#FAF6F0] text-[#241712] rounded-3xl p-6 sm:p-8 shadow-md">
          {booked ? (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-[#4D644B] text-[#F2EAE0] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-['Syne'] text-2xl font-bold mb-2">
                Kursi Slow Bar Dipesan!
              </h3>
              <p className="text-sm text-[#241712]/70 mb-6">
                Atas nama <strong>{name || 'Tamu'}</strong> ({guests}) pada sesi{' '}
                <strong>{selectedSession}</strong>. Tercatat juga di Panel Admin.
              </p>
              <button
                onClick={() => {
                  setBooked(false);
                  setName('');
                }}
                className="px-6 py-2.5 rounded-full bg-[#241712] text-[#F2EAE0] text-xs font-semibold cursor-pointer"
              >
                Ubah Jadwal
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B85838]">
                <Calendar className="w-4 h-4" />
                <span>Booking Sesi Slow Bar</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#241712]/70 mb-2">
                  Pilih Sesi
                </label>
                <div className="flex flex-wrap gap-2">
                  {SESSIONS.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSelectedSession(s)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        selectedSession === s
                          ? 'bg-[#241712] text-[#F2EAE0]'
                          : 'bg-[#E7DDD0] text-[#241712]/80 hover:bg-[#d8cbb9]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#241712]/70 mb-1.5">
                    Nama Anda
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="cth. Raka Putra"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#F2EAE0] border border-[#241712]/15 focus:border-[#B85838] text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#241712]/70 mb-1.5">
                    Jumlah Kursi
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#F2EAE0] border border-[#241712]/15 focus:border-[#B85838] text-sm outline-none"
                  >
                    <option>1 Kursi</option>
                    <option>2 Kursi</option>
                    <option>4 Kursi</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#B85838] hover:bg-[#241712] text-[#F2EAE0] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Kunci Kursi Slow Bar
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
