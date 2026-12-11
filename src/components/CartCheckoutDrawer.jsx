import { useState, useMemo } from 'react';
import { X, Trash2, Truck, ArrowRight, ShoppingBag } from 'lucide-react';
import { SHIPPING_ZONES } from '../data/coffeeData';

function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onProceedToPayment,
}) {
  const [zoneId, setZoneId] = useState(SHIPPING_ZONES[0].id);
  const [customer, setCustomer] = useState('Raka Pratama');
  const [phone, setPhone] = useState('0812-3456-7890');
  const [address, setAddress] = useState('Jl. Bangka Raya No. 14, Jakarta Selatan');

  const zone = useMemo(
    () => SHIPPING_ZONES.find((z) => z.id === zoneId) || SHIPPING_ZONES[0],
    [zoneId],
  );

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalGrams = cart.reduce(
    (sum, item) => sum + (item.weightGrams || 300) * item.qty,
    0,
  );
  const billableKg = Math.max(1, Math.ceil(totalGrams / 1000));
  const shippingCost = cart.length
    ? zone.baseRate + Math.max(0, billableKg - 1) * zone.perKg
    : 0;
  const grandTotal = subtotal + shippingCost;

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    onProceedToPayment({
      customer,
      phone,
      city: zone.label,
      courier: `${zone.courier} (${zone.eta})`,
      address,
      subtotal,
      shippingCost,
      total: grandTotal,
      billableKg,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#241712]/55 backdrop-blur-xs"
      />
      <aside className="relative w-full max-w-md bg-[#FAF6F0] text-[#241712] h-full shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-[#241712]/10 flex items-center justify-between bg-[#F2EAE0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B85838]" />
            <div>
              <h3 className="font-['Syne'] text-lg font-bold leading-none">
                Keranjang &amp; Ongkir
              </h3>
              <span className="text-[11px] text-[#241712]/60">
                Simulasi Checkout Paket Pro
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="p-2 rounded-full hover:bg-[#241712]/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="font-['Syne'] text-base font-bold">
                Keranjang masih kosong
              </p>
              <p className="text-xs text-[#241712]/65">
                Tambahkan biji kopi dari Katalog atau minuman dari Daftar Seduh
                Kedai.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="p-3.5 rounded-2xl bg-[#F2EAE0] border border-[#241712]/10 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-xs sm:text-sm truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#241712]/65">
                        {item.variant} • {formatRp(item.price)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        className="w-7 h-7 rounded-lg bg-[#FAF6F0] border border-[#241712]/15 text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold w-4 text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        className="w-7 h-7 rounded-lg bg-[#FAF6F0] border border-[#241712]/15 text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label="Hapus item"
                        className="p-1.5 text-[#B85838] hover:bg-[#B85838]/10 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping Calculator UI Preview */}
              <div className="p-4 rounded-2xl bg-[#E7DDD0]/75 border border-[#241712]/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#B85838]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4" />
                    Kalkulasi Ongkir Otomatis
                  </span>
                  <span className="text-[#241712]/70 font-medium">
                    {(totalGrams / 1000).toFixed(2)} kg ({billableKg} kg tarif)
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#241712]/75 mb-1">
                    Pilih Wilayah &amp; Kurir
                  </label>
                  <select
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#241712]/15 text-xs font-medium outline-none"
                  >
                    {SHIPPING_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label} — {z.courier}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between text-xs text-[#241712]/75 pt-1">
                  <span>Estimasi Tiba: {zone.eta}</span>
                  <span className="font-bold text-[#241712]">
                    {formatRp(shippingCost)}
                  </span>
                </div>
              </div>

              {/* Recipient Info */}
              <form id="checkoutPreviewForm" onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#241712]/70 mb-1">
                      Nama Penerima
                    </label>
                    <input
                      type="text"
                      required
                      value={customer}
                      onChange={(e) => setCustomer(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#241712]/70 mb-1">
                      No. WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#241712]/70 mb-1">
                    Alamat Pengiriman
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none"
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#241712]/10 bg-[#F2EAE0] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#241712]/70">
                <span>Subtotal Produk</span>
                <span>{formatRp(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#241712]/70">
                <span>Ongkir ({zone.courier})</span>
                <span>{formatRp(shippingCost)}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-[#241712]/10">
                <span>Total Bayar</span>
                <span className="text-[#B85838]">{formatRp(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkoutPreviewForm"
              className="w-full py-3.5 rounded-full bg-[#241712] hover:bg-[#B85838] text-[#F2EAE0] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Lanjut ke Payment Gateway</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
