import { useState } from 'react';
import { X, QrCode, Building2, Wallet, Copy, CheckCircle2, ShieldCheck } from 'lucide-react';

function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

const METHODS = [
  { id: 'qris', label: 'QRIS Instan', sub: 'Semua E-Wallet & M-Banking', icon: QrCode },
  { id: 'va', label: 'Virtual Account', sub: 'BCA • Mandiri • BNI', icon: Building2 },
  { id: 'ewallet', label: 'E-Wallet', sub: 'GoPay • OVO • DANA', icon: Wallet },
];

export default function PaymentGatewayModal({ checkoutDraft, onClose, onConfirmPaid }) {
  const [method, setMethod] = useState('qris');
  const [bank, setBank] = useState('BCA');
  const [copied, setCopied] = useState(false);

  if (!checkoutDraft) return null;

  const vaNumbers = {
    BCA: '3901 0812 8890 2424',
    Mandiri: '8950 8812 4401 2424',
    BNI: '8810 0812 7700 2424',
  };

  const selectedMethodLabel =
    method === 'qris'
      ? 'QRIS Instan'
      : method === 'va'
      ? `VA ${bank}`
      : 'E-Wallet Instan';

  const handleCopy = () => {
    navigator.clipboard?.writeText(vaNumbers[bank].replace(/\s+/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#241712]/65 backdrop-blur-xs"
      />
      <div className="relative w-full max-w-lg bg-[#FAF6F0] text-[#241712] rounded-3xl shadow-2xl border border-[#241712]/10 overflow-hidden">
        <div className="px-6 py-4 bg-[#241712] text-[#F2EAE0] flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#E5B88B] font-bold">
              Payment Gateway Otomatis • UI Preview
            </div>
            <h3 className="font-['Syne'] text-lg font-bold">
              Pembayaran Kala Roastery
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup payment gateway"
            className="p-2 rounded-full bg-[#F2EAE0]/10 hover:bg-[#F2EAE0]/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Amount Summary */}
          <div className="p-4 rounded-2xl bg-[#F2EAE0] border border-[#241712]/10 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[#241712]/65">
                Total Tagihan ({checkoutDraft.courier})
              </div>
              <div className="font-['Newsreader'] italic text-2xl font-bold text-[#B85838]">
                {formatRp(checkoutDraft.total)}
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4D644B]/15 text-[#3B4F39] text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Preview Aman
            </span>
          </div>

          {/* Method Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {METHODS.map((m) => {
              const Icon = m.icon;
              const active = method === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#241712] text-[#F2EAE0] border-[#241712]'
                      : 'bg-[#F2EAE0] text-[#241712] border-[#241712]/10 hover:bg-[#E7DDD0]'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-1.5 text-[#B85838]" />
                  <div className="text-xs font-bold leading-tight">{m.label}</div>
                  <div className="text-[10px] opacity-70 mt-0.5 leading-tight">
                    {m.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Method Body Preview */}
          {method === 'qris' && (
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#241712]/10 text-center space-y-3">
              <div className="text-xs font-bold text-[#241712]">
                Scan QRIS Simulasi Pembayaran
              </div>
              <div className="w-32 h-32 mx-auto p-3 rounded-2xl bg-[#F2EAE0] border border-[#241712]/15 grid grid-cols-4 gap-1.5">
                {[1,1,0,1, 1,0,1,0, 0,1,1,1, 1,0,0,1].map((cell, i) => (
                  <span
                    key={i}
                    className={`rounded-xs ${
                      cell
                        ? i % 3 === 0
                          ? 'bg-[#B85838]'
                          : 'bg-[#241712]'
                        : 'bg-[#FAF6F0]'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-[#241712]/65">
                Berlaku selama 15 menit • Verifikasi status otomatis (preview)
              </p>
            </div>
          )}

          {method === 'va' && (
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#241712]/10 space-y-3">
              <div className="flex gap-2">
                {['BCA', 'Mandiri', 'BNI'].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBank(b)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                      bank === b
                        ? 'bg-[#B85838] text-[#F2EAE0]'
                        : 'bg-[#F2EAE0] text-[#241712]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-[#F2EAE0] flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] text-[#241712]/60 uppercase">
                    Nomor Virtual Account {bank}
                  </div>
                  <div className="font-mono text-sm font-bold tracking-wider">
                    {vaNumbers[bank]}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#241712] text-[#F2EAE0] text-[11px] font-semibold cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>
            </div>
          )}

          {method === 'ewallet' && (
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#241712]/10 space-y-2 text-xs">
              <div className="font-bold">Konfirmasi Deep-Link E-Wallet</div>
              <p className="text-[#241712]/70 leading-relaxed">
                Pada versi produksi, tombol bayar di bawah akan mengarahkan ke
                aplikasi GoPay, OVO, atau DANA atas nama{' '}
                <strong>{checkoutDraft.customer}</strong>.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => onConfirmPaid(selectedMethodLabel)}
            className="w-full py-3.5 rounded-full bg-[#B85838] hover:bg-[#241712] text-[#F2EAE0] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Simulasikan Bayar Lunas Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
}
