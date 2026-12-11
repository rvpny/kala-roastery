import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Receipt,
  Calendar,
  ArrowLeft,
  Plus,
  Trash2,
} from 'lucide-react';
import { DripperLogo } from './Navbar';

function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

const ORDER_STATUSES = [
  'Lunas (Terverifikasi)',
  'Sedang Disangrai',
  'Dikirim Kurir',
  'Selesai',
];

export default function AdminPanel({
  products,
  orders,
  reservations,
  onAddProduct,
  onDeleteProduct,
  onUpdateProductPrice,
  onUpdateOrderStatus,
  onBackToStore,
}) {
  const [tab, setTab] = useState('overview');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Biji Sangrai');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('20');
  const [note, setNote] = useState('');

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;
    onAddProduct({
      id: 'p-' + Date.now(),
      name: name.trim(),
      category,
      price: Number(price),
      weightGrams: 300,
      stock: Number(stock || 15),
      badge: 'Baru',
      variants: ['Whole Bean', 'Giling V60', 'Giling Espresso'],
      note: note.trim() || 'Produk baru ditambahkan dari Panel Admin UI Preview.',
      image:
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
    });
    setName('');
    setPrice('');
    setNote('');
  };

  return (
    <div className="min-h-dvh bg-[#F2EAE0] text-[#241712] flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="lg:w-68 bg-[#241712] text-[#F2EAE0] p-6 flex flex-col justify-between gap-8 shrink-0">
        <div>
          <div className="flex items-center gap-3 pb-6 border-b border-[#F2EAE0]/12">
            <DripperLogo className="w-9 h-9" />
            <div>
              <div className="font-['Syne'] text-lg font-extrabold leading-none">
                kala. admin
              </div>
              <span className="text-[11px] text-[#E5B88B]">
                Panel Manajemen Pro
              </span>
            </div>
          </div>

          <nav className="mt-6 grid grid-cols-2 lg:grid-cols-1 gap-2">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'products', label: 'Manajemen Produk', icon: Package },
              { id: 'orders', label: 'Manajemen Pesanan', icon: Receipt },
              { id: 'reservations', label: 'Reservasi Slow Bar', icon: Calendar },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B85838] text-[#F2EAE0]'
                      : 'text-[#F2EAE0]/75 hover:bg-[#F2EAE0]/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={onBackToStore}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#FAF6F0] text-[#241712] hover:bg-[#E5B88B] text-xs font-bold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Storefront</span>
        </button>
      </aside>

      {/* Admin Main Area */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-['Syne'] text-2xl sm:text-3xl font-bold">
                {tab === 'overview' && 'Ringkasan Bisnis Roastery'}
                {tab === 'products' && 'Manajemen Produk & Stok'}
                {tab === 'orders' && 'Manajemen Pesanan & Transaksi'}
                {tab === 'reservations' && 'Daftar Reservasi Slow Bar'}
              </h1>
              <p className="text-xs sm:text-sm text-[#241712]/65 mt-1">
                UI Preview — perubahan produk atau status transaksi langsung
                tercermin di storefront.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#4D644B] text-[#F2EAE0] text-xs font-semibold">
              Mode Preview Aktif
            </span>
          </div>

          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#241712]/10">
                  <div className="text-[11px] uppercase font-bold text-[#241712]/55">
                    Produk Katalog
                  </div>
                  <div className="font-['Syne'] text-3xl font-bold text-[#B85838] mt-1">
                    {products.length}
                  </div>
                </div>
                <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#241712]/10">
                  <div className="text-[11px] uppercase font-bold text-[#241712]/55">
                    Total Pesanan
                  </div>
                  <div className="font-['Syne'] text-3xl font-bold text-[#241712] mt-1">
                    {orders.length}
                  </div>
                </div>
                <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#241712]/10">
                  <div className="text-[11px] uppercase font-bold text-[#241712]/55">
                    Reservasi Kursi
                  </div>
                  <div className="font-['Syne'] text-3xl font-bold text-[#4D644B] mt-1">
                    {reservations.length}
                  </div>
                </div>
                <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#241712]/10">
                  <div className="text-[11px] uppercase font-bold text-[#241712]/55">
                    Omzet Preview
                  </div>
                  <div className="font-['Newsreader'] italic text-2xl font-bold text-[#241712] mt-1">
                    {formatRp(totalRevenue)}
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF6F0] rounded-3xl p-6 border border-[#241712]/10">
                <h2 className="font-['Syne'] text-lg font-bold mb-4">
                  Transaksi Terbaru
                </h2>
                <div className="space-y-3">
                  {orders.slice(0, 4).map((o) => (
                    <div
                      key={o.id}
                      className="p-4 rounded-2xl bg-[#F2EAE0] flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <strong className="text-sm">{o.id}</strong> — {o.customer}{' '}
                        <span className="text-[#241712]/60">({o.paymentMethod})</span>
                        <div className="text-[#241712]/65 mt-0.5">{o.items}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm">
                          {formatRp(o.total)}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#B85838] text-[#F2EAE0] font-semibold">
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'products' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAdd}
                className="bg-[#FAF6F0] rounded-3xl p-6 border border-[#241712]/10 space-y-4"
              >
                <h2 className="font-['Syne'] text-lg font-bold">
                  Tambah Produk Katalog Baru
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nama Produk Kopi / Alat"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                  >
                    <option>Biji Sangrai</option>
                    <option>Siap Minum</option>
                    <option>Alat Seduh</option>
                  </select>
                  <input
                    type="number"
                    required
                    placeholder="Harga (Rp)"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Stok"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Catatan rasa / deskripsi singkat"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B85838] hover:bg-[#241712] text-[#F2EAE0] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Produk</span>
                  </button>
                </div>
              </form>

              <div className="bg-[#FAF6F0] rounded-3xl p-6 border border-[#241712]/10 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#241712]/10 text-[#241712]/60 uppercase text-[11px]">
                      <th className="pb-3 pr-4">Produk</th>
                      <th className="pb-3 pr-4">Kategori</th>
                      <th className="pb-3 pr-4">Stok</th>
                      <th className="pb-3 pr-4">Harga (Edit Cepat)</th>
                      <th className="pb-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#241712]/10">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 pr-4 font-semibold">{p.name}</td>
                        <td className="py-3 pr-4">{p.category}</td>
                        <td className="py-3 pr-4">{p.stock}</td>
                        <td className="py-3 pr-4">
                          <input
                            type="number"
                            value={p.price}
                            onChange={(e) =>
                              onUpdateProductPrice(p.id, Number(e.target.value || 0))
                            }
                            className="w-28 px-2.5 py-1.5 rounded-lg bg-[#F2EAE0] border border-[#241712]/15 text-xs font-bold"
                          />
                        </td>
                        <td className="py-3">
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#B85838]/12 text-[#B85838] hover:bg-[#B85838] hover:text-[#F2EAE0] font-semibold transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <div className="bg-[#FAF6F0] rounded-3xl p-6 border border-[#241712]/10 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#241712]/10 text-[#241712]/60 uppercase text-[11px]">
                    <th className="pb-3 pr-4">Invoice</th>
                    <th className="pb-3 pr-4">Pelanggan &amp; Tujuan</th>
                    <th className="pb-3 pr-4">Item &amp; Ongkir</th>
                    <th className="pb-3 pr-4">Total</th>
                    <th className="pb-3">Ubah Status Transaksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#241712]/10">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3.5 pr-4 font-bold">
                        {o.id}
                        <div className="text-[10px] font-normal text-[#241712]/55">
                          {o.paymentMethod}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold">{o.customer}</div>
                        <div className="text-[11px] text-[#241712]/65">
                          {o.city}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 max-w-xs">
                        <div>{o.items}</div>
                        <div className="text-[11px] text-[#241712]/60">
                          Ongkir: {formatRp(o.shippingCost)}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-[#B85838]">
                        {formatRp(o.total)}
                      </td>
                      <td className="py-3.5">
                        <select
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)}
                          className="px-3 py-1.5 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs font-semibold outline-none"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'reservations' && (
            <div className="bg-[#FAF6F0] rounded-3xl p-6 border border-[#241712]/10">
              {reservations.length === 0 ? (
                <p className="text-xs text-[#241712]/65">
                  Belum ada reservasi kursi Slow Bar baru dari storefront.
                </p>
              ) : (
                <div className="space-y-3">
                  {reservations.map((r) => (
                    <div
                      key={r.id}
                      className="p-4 rounded-2xl bg-[#F2EAE0] flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <strong className="text-sm">{r.name}</strong> ({r.guests})
                        <div className="text-[#241712]/65 mt-0.5">{r.session}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#4D644B] text-[#F2EAE0] font-semibold">
                        Terkonfirmasi • {r.id}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
