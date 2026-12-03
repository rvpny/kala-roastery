import { useState } from 'react';
import { Mountain, Flame } from 'lucide-react';
import { ORIGIN_BEANS } from '../data/coffeeData';

function StatBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-[#F2EAE0]/75">{label}</span>
        <span className="font-semibold text-[#E8C5A5]">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-[#F2EAE0]/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#B85838] transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function OriginExplorer() {
  const [selectedId, setSelectedId] = useState(ORIGIN_BEANS[0].id);
  const bean =
    ORIGIN_BEANS.find((b) => b.id === selectedId) || ORIGIN_BEANS[0];

  return (
    <section
      id="origins"
      className="py-10 sm:py-14 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="bg-[#241712] text-[#F2EAE0] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#B85838]/25 text-[#E8C5A5] text-[11px] font-semibold uppercase tracking-[0.18em] mb-3">
              Roastery Archive
            </span>
            <h2 className="font-['Syne'] text-3xl sm:text-4xl font-bold">
              Eksplorasi Single Origin
            </h2>
          </div>

          {/* Bean Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {ORIGIN_BEANS.map((item) => {
              const active = item.id === bean.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B85838] text-[#F2EAE0]'
                      : 'bg-[#F2EAE0]/10 text-[#F2EAE0]/75 hover:bg-[#F2EAE0]/20'
                  }`}
                >
                  {item.name.split(' ').slice(0, 2).join(' ')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#19100C]">
              <img
                key={bean.id}
                src={bean.image}
                alt={bean.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D644B] text-[#F2EAE0] text-xs font-semibold">
                <Mountain className="w-3.5 h-3.5" />
                {bean.altitude}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2EAE0]/10 text-[#E8C5A5] text-xs font-semibold">
                <Flame className="w-3.5 h-3.5 text-[#B85838]" />
                {bean.roast} • {bean.process}
              </span>
            </div>

            <h3 className="font-['Newsreader'] italic text-3xl sm:text-4xl text-[#F2EAE0]">
              {bean.name}
            </h3>

            <p className="text-sm text-[#F2EAE0]/75 leading-relaxed">
              {bean.story}
            </p>

            {/* Tasting Notes */}
            <div className="flex flex-wrap gap-2">
              {bean.notes.map((note) => (
                <span
                  key={note}
                  className="px-3.5 py-1 rounded-full border border-[#F2EAE0]/20 text-xs text-[#E8C5A5]"
                >
                  {note}
                </span>
              ))}
            </div>

            {/* Flavor Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <StatBar label="Acidity" value={bean.acidity} />
              <StatBar label="Body" value={bean.body} />
              <StatBar label="Sweetness" value={bean.sweetness} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
