import { useState } from 'react';
import { Plus } from 'lucide-react';
import { MENU_GROUPS } from '../data/coffeeData';

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function CoffeeMenuBoard({ onAddToCart }) {
  const [milkType, setMilkType] = useState('oat');
  const [serveTemp, setServeTemp] = useState('hot');

  return (
    <section
      id="menu"
      className="py-10 sm:py-14 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-24"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E7DDD0] text-[#B85838] text-[11px] font-semibold uppercase tracking-[0.18em] mb-3">
            Menu Board
          </span>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-bold text-[#241712]">
            Daftar Seduh Kedai
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#241712]/65 max-w-md">
          Pesan langsung minuman kedai untuk pickup atau delivery instan lewat
          keranjang belanja.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MENU_GROUPS.map((group) => {
          const isEspresso = group.id === 'espresso';

          return (
            <div
              key={group.id}
              className="bg-[#FAF6F0] rounded-3xl p-6 sm:p-8 border border-[#241712]/10 shadow-xs"
            >
              <div className="pb-5 mb-6 border-b border-[#241712]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-['Syne'] text-2xl font-bold text-[#241712]">
                    {group.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#241712]/65 mt-1">
                    {group.subtitle}
                  </p>
                </div>

                {isEspresso ? (
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#E7DDD0] self-start sm:self-auto shrink-0">
                    <button
                      onClick={() => setMilkType('dairy')}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        milkType === 'dairy'
                          ? 'bg-[#241712] text-[#F2EAE0]'
                          : 'text-[#241712]/70 hover:text-[#241712]'
                      }`}
                    >
                      Fresh Milk
                    </button>
                    <button
                      onClick={() => setMilkType('oat')}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        milkType === 'oat'
                          ? 'bg-[#241712] text-[#F2EAE0]'
                          : 'text-[#241712]/70 hover:text-[#241712]'
                      }`}
                    >
                      Oat (+5K)
                    </button>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#E7DDD0] self-start sm:self-auto shrink-0">
                    <button
                      onClick={() => setServeTemp('hot')}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        serveTemp === 'hot'
                          ? 'bg-[#B85838] text-[#F2EAE0]'
                          : 'text-[#241712]/70 hover:text-[#241712]'
                      }`}
                    >
                      Hot
                    </button>
                    <button
                      onClick={() => setServeTemp('iced')}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        serveTemp === 'iced'
                          ? 'bg-[#B85838] text-[#F2EAE0]'
                          : 'text-[#241712]/70 hover:text-[#241712]'
                      }`}
                    >
                      Iced (+3K)
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {group.items.map((item) => {
                  let finalPrice = item.basePrice;
                  let extraLabel = '';

                  if (isEspresso && item.usesMilk) {
                    if (milkType === 'oat') {
                      finalPrice += 5000;
                      extraLabel = 'Oatside Barista';
                    } else {
                      extraLabel = 'Fresh Milk';
                    }
                  }

                  if (!isEspresso && item.hasTemp) {
                    if (serveTemp === 'iced') {
                      finalPrice += 3000;
                      extraLabel = 'Japanese Iced';
                    } else {
                      extraLabel = 'Hot Brew';
                    }
                  }

                  const variantLabel = extraLabel || item.badge;

                  return (
                    <div
                      key={item.name}
                      className="p-4 rounded-2xl bg-[#F2EAE0]/70 hover:bg-[#E7DDD0] transition-colors flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-['Syne'] text-base font-bold text-[#241712]">
                            {item.name}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#241712]/8 text-[#B85838] text-[10px] font-bold">
                            {variantLabel}
                          </span>
                        </div>
                        <p className="text-xs text-[#241712]/70 leading-relaxed">
                          {item.note}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-['Newsreader'] italic text-lg font-semibold text-[#241712]">
                          {formatRp(finalPrice)}
                        </span>
                        {onAddToCart && (
                          <button
                            type="button"
                            onClick={() =>
                              onAddToCart({
                                id: `menu-${item.name.toLowerCase().replace(/\s+/g, '-')}`,
                                name: item.name,
                                price: finalPrice,
                                variant: variantLabel,
                                weightGrams: 350,
                              })
                            }
                            aria-label={`Tambah ${item.name} ke keranjang`}
                            className="w-8 h-8 rounded-full bg-[#241712] hover:bg-[#B85838] text-[#F2EAE0] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
