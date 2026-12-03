import { useState } from 'react';
import { MENU_GROUPS } from '../data/coffeeData';

export default function CoffeeMenuBoard() {
  const [milkType, setMilkType] = useState('oat');

  return (
    <section
      id="menu"
      className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E7DDD0] text-[#B85838] text-[11px] font-semibold uppercase tracking-[0.18em] mb-3">
            Menu Board
          </span>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-bold text-[#241712]">
            Daftar Seduh Kedai
          </h2>
        </div>

        {/* Milk Option Pill Toggle */}
        <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#E7DDD0] self-start sm:self-auto">
          <button
            onClick={() => setMilkType('oat')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              milkType === 'oat'
                ? 'bg-[#241712] text-[#F2EAE0]'
                : 'text-[#241712]/70 hover:text-[#241712]'
            }`}
          >
            Oat Milk (Standar)
          </button>
          <button
            onClick={() => setMilkType('dairy')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              milkType === 'dairy'
                ? 'bg-[#241712] text-[#F2EAE0]'
                : 'text-[#241712]/70 hover:text-[#241712]'
            }`}
          >
            Fresh Milk
          </button>
        </div>
      </div>

      {/* Editorial 2-Column Menu Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MENU_GROUPS.map((group) => (
          <div
            key={group.id}
            className="bg-[#FAF6F0] rounded-3xl p-6 sm:p-8 border border-[#241712]/10 shadow-xs"
          >
            <div className="pb-5 mb-6 border-b border-[#241712]/10">
              <h3 className="font-['Syne'] text-2xl font-bold text-[#241712]">
                {group.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#241712]/65 mt-1">
                {group.subtitle}
                {group.id === 'espresso' && (
                  <span className="ml-1 font-semibold text-[#B85838]">
                    ({milkType === 'oat' ? 'Oatside Barista' : 'Susu Segar'})
                  </span>
                )}
              </p>
            </div>

            <div className="space-y-4">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-2xl bg-[#F2EAE0]/70 hover:bg-[#E7DDD0] transition-colors flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-['Syne'] text-base font-bold text-[#241712]">
                        {item.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#241712]/8 text-[#B85838] text-[10px] font-bold">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#241712]/70 leading-relaxed">
                      {item.note}
                    </p>
                  </div>

                  <span className="font-['Newsreader'] italic text-lg font-semibold text-[#241712] shrink-0">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
