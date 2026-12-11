import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const QUICK_REPLIES = [
  'Biji Aceh Gayo sangrai kapan?',
  'Ongkir sameday Jabodetabek berapa?',
  'Apakah Slow Bar hari Sabtu buka?',
];

export default function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'admin',
      text: 'Halo! Ada yang bisa kami bantu seputar biji sangrai, ongkir, atau reservasi Slow Bar?',
      time: 'Admin Kala',
    },
  ]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [...prev, { from: 'user', text: clean, time: 'Anda' }]);
    setInput('');

    setTimeout(() => {
      let reply =
        'Terima kasih sudah menghubungi Kala Roastery! Ini adalah UI Preview Chat Admin — tim barista kami siap membantu pada jam 07.00–22.00 WIB.';
      if (clean.toLowerCase().includes('gayo')) {
        reply =
          'Batch Aceh Gayo disangrai setiap Selasa pagi dan tersedia dalam varian Whole Bean atau giling V60/Espresso.';
      } else if (clean.toLowerCase().includes('ongkir')) {
        reply =
          'Anda bisa cek tarif ongkir otomatis langsung di Drawer Keranjang sesuai wilayah pengiriman!';
      } else if (clean.toLowerCase().includes('slow bar')) {
        reply =
          'Meja Slow Bar buka tiap hari dan sesi Public Cupping hadir tiap Sabtu jam 10:00 WIB.';
      }
      setMessages((prev) => [
        ...prev,
        { from: 'admin', text: reply, time: 'Barista Kala' },
      ]);
    }, 450);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div className="mb-3 w-80 sm:w-96 bg-[#FAF6F0] text-[#241712] rounded-3xl shadow-2xl border border-[#241712]/15 overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 bg-[#241712] text-[#F2EAE0] flex items-center justify-between">
            <div>
              <div className="font-['Syne'] text-sm font-bold">
                Chat Langsung Admin
              </div>
              <div className="text-[11px] text-[#E5B88B]">
                Kala Roastery Concierge • Online
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup chat admin"
              className="p-1.5 rounded-full bg-[#F2EAE0]/10 hover:bg-[#F2EAE0]/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 h-64 overflow-y-auto space-y-2.5 bg-[#F2EAE0]/60">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.from === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-[#B85838] text-[#F2EAE0] rounded-br-xs'
                      : 'bg-[#FAF6F0] text-[#241712] border border-[#241712]/10 rounded-bl-xs'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[10px] text-[#241712]/50 mt-0.5 px-1">
                  {m.time}
                </span>
              </div>
            ))}
          </div>

          <div className="px-3 py-2 flex flex-wrap gap-1.5 border-t border-[#241712]/10 bg-[#FAF6F0]">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-full bg-[#E7DDD0] hover:bg-[#d8cbb9] text-[10px] font-semibold text-[#241712] cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-[#241712]/10 bg-[#FAF6F0] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pesan ke admin..."
              className="flex-1 px-3.5 py-2 rounded-full bg-[#F2EAE0] border border-[#241712]/15 text-xs outline-none focus:border-[#B85838]"
            />
            <button
              type="submit"
              aria-label="Kirim pesan"
              className="p-2.5 rounded-full bg-[#241712] hover:bg-[#B85838] text-[#F2EAE0] transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#241712] hover:bg-[#B85838] text-[#F2EAE0] text-xs font-bold shadow-xl border border-[#F2EAE0]/15 transition-colors cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 text-[#E5B88B]" />
        <span>Chat Admin</span>
      </button>
    </div>
  );
}
