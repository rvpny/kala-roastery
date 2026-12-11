import { useState } from 'react';
import { Search, ShoppingBag, PackageCheck } from 'lucide-react';

function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

const CATEGORIES = ['Semua', 'Biji Sangrai', 'Siap Minum', 'Alat Seduh'];

export default function ProductCatalog({ products, onAddToCart }) {
  const [activeCat, setActiveCat] = useState('Semua');
  const [query, setQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState({});

  const filtered = products.filter((p) => {
    const matchCat = activeCat === 'Semua' || p.category === activeCat;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.note.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const getVariant = (p) =>
    selectedVariants[p.id] || (p.variants && p.variants[0]) || 'Reguler';

  return (
    <section
      id="katalog"
      className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#B85838]/15 text-[#B85838] text-[11px] font-bold uppercase tracking-[0.18em] mb-3">
            Online Roastery Store • UI Preview
          </span>
          <h2 className="font-['Syne'] text-3xl sm:text-5xl font-bold text-[#241712]">
            Katalog Biji &amp; Alat Seduh
          </h2>
          <p className="text-xs sm:text-sm text-[#241712]/70 mt-2 max-w-xl">
            Pilih varian sangrai atau ukuran kemasan, tambahkan ke keranjang, lalu
            simulasikan kalkulasi ongkir otomatis dan checkout Payment Gateway.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#241712]/45 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari biji kopi, alat seduh..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF6F0] border border-[#241712]/15 text-xs sm:text-sm outline-none focus:border-[#B85838]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => {
          const active = activeCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#241712] text-[#F2EAE0]'
                  : 'bg-[#FAF6F0] text-[#241712]/75 border border-[#241712]/10 hover:bg-[#E7DDD0]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#FAF6F0] rounded-3xl p-10 text-center border border-[#241712]/10 text-sm text-[#241712]/65">
          Produk tidak ditemukan untuk pencarian &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const variant = getVariant(product);
            return (
              <article
                key={product.id}
                className="bg-[#FAF6F0] rounded-3xl border border-[#241712]/10 overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/10] bg-[#E7DDD0] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#241712]/85 text-[#F2EAE0] text-[10px] font-bold uppercase tracking-wider">
                    {product.badge || product.category}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF6F0]/90 text-[#241712] text-[10px] font-semibold">
                    <PackageCheck className="w-3 h-3 text-[#4D644B]" />
                    Stok: {product.stock}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 gap-3">
                  <div className="flex-1">
                    <div className="text-[11px] font-semibold text-[#B85838] mb-1">
                      {product.category} • {product.weightGrams}g
                    </div>
                    <h3 className="font-['Syne'] text-lg font-bold text-[#241712] leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#241712]/70 mt-1.5 leading-relaxed">
                      {product.note}
                    </p>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-[#241712]/55 mb-1">
                      Pilih Varian / Gilingan
                    </label>
                    <select
                      value={variant}
                      onChange={(e) =>
                        setSelectedVariants((prev) => ({
                          ...prev,
                          [product.id]: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs font-medium outline-none focus:border-[#B85838]"
                    >
                      {(product.variants || ['Reguler']).map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-3 border-t border-[#241712]/10 flex items-center justify-between gap-3">
                    <span className="font-['Newsreader'] italic text-xl font-semibold text-[#241712]">
                      {formatRp(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          variant,
                          weightGrams: product.weightGrams || 300,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#B85838] hover:bg-[#241712] text-[#F2EAE0] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>+ Keranjang</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
