import { CheckCircle2, Clock, Flame, Truck, X } from 'lucide-react';

function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

const STEPS = [
  { key: 'Lunas (Terverifikasi)', label: 'Lunas', icon: CheckCircle2 },
  { key: 'Sedang Disangrai', label: 'Disangrai / Siap', icon: Flame },
  { key: 'Dikirim Kurir', label: 'Dikirim Kurir', icon: Truck },
];

export function TransactionToast({ toastMessage, onOpenTracker, onDismiss }) {
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-24 left-4 sm:left-6 z-40 max-w-sm bg-[#241712] text-[#F2EAE0] rounded-2xl p-4 shadow-2xl border border-[#B85838]/60 flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-[#E5B88B] shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#E5B88B]">
          Notif Status Transaksi
        </div>
        <p className="text-xs leading-relaxed mt-0.5">{toastMessage}</p>
        {onOpenTracker && (
          <button
            type="button"
            onClick={onOpenTracker}
            className="mt-2 text-[11px] font-bold text-[#F2EAE0] underline underline-offset-2 cursor-pointer"
          >
            Lihat Detail Status Transaksi →
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="p-1 rounded-full hover:bg-[#F2EAE0]/10 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function TransactionTrackerModal({ order, onClose }) {
  if (!order) return null;

  const stepIndex =
    order.status === 'Dikirim Kurir' || order.status === 'Selesai'
      ? 2
      : order.status === 'Sedang Disangrai'
      ? 1
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#241712]/60 backdrop-blur-xs"
      />
      <div className="relative w-full max-w-md bg-[#FAF6F0] text-[#241712] rounded-3xl shadow-2xl border border-[#241712]/10 overflow-hidden">
        <div className="px-6 py-4 bg-[#4D644B] text-[#F2EAE0] flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-[#E5B88B] font-bold">
              Pelacakan Transaksi • {order.id}
            </div>
            <h3 className="font-['Syne'] text-lg font-bold">
              Status: {order.status}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup pelacakan"
            className="p-2 rounded-full bg-[#F2EAE0]/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-3 gap-2">
            {STEPS.map((st, idx) => {
              const Icon = st.icon;
              const active = idx <= stepIndex;
              return (
                <div
                  key={st.key}
                  className={`p-3 rounded-2xl border text-center ${
                    active
                      ? 'bg-[#4D644B]/12 border-[#4D644B] text-[#241712]'
                      : 'bg-[#F2EAE0] border-[#241712]/10 text-[#241712]/45'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 mx-auto mb-1 ${
                      active ? 'text-[#4D644B]' : 'text-[#241712]/35'
                    }`}
                  />
                  <div className="text-[11px] font-bold">{st.label}</div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-[#F2EAE0] border border-[#241712]/10 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#241712]/65">Pemesan</span>
              <span className="font-semibold">{order.customer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#241712]/65">Metode Bayar</span>
              <span className="font-semibold">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#241712]/65">Tujuan</span>
              <span className="font-semibold text-right max-w-[200px]">
                {order.city}
              </span>
            </div>
            <div className="pt-2 border-t border-[#241712]/10">
              <span className="text-[#241712]/65 block mb-1">Item Pesanan</span>
              <span className="font-semibold">{order.items}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#241712]/10 text-sm font-bold">
              <span>Total Dibayar</span>
              <span className="text-[#B85838]">{formatRp(order.total)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#241712]/65">
            <Clock className="w-3.5 h-3.5 text-[#B85838]" />
            <span>
              Tip Preview: Ubah status pesanan di <strong>Panel Admin</strong>{' '}
              untuk melihat notifikasi status diperbarui.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
