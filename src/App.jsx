import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OriginExplorer from './components/OriginExplorer';
import CoffeeMenuBoard from './components/CoffeeMenuBoard';
import ProductCatalog from './components/ProductCatalog';
import SlowBarSection from './components/SlowBarSection';
import Footer from './components/Footer';
import CartCheckoutDrawer from './components/CartCheckoutDrawer';
import PaymentGatewayModal from './components/PaymentGatewayModal';
import {
  TransactionToast,
  TransactionTrackerModal,
} from './components/TransactionNotifBar';
import AdminPanel from './components/AdminPanel';
import LiveChatWidget from './components/LiveChatWidget';
import { CATALOG_PRODUCTS, INITIAL_ORDERS } from './data/coffeeData';

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [adminMode, setAdminMode] = useState(false);
  const [activeSection, setActiveSection] = useState('brew');

  const [products, setProducts] = useState(() =>
    loadLS('kala_products', CATALOG_PRODUCTS),
  );
  const [orders, setOrders] = useState(() =>
    loadLS('kala_orders', INITIAL_ORDERS),
  );
  const [reservations, setReservations] = useState(() =>
    loadLS('kala_reservations', []),
  );
  const [cart, setCart] = useState([]);

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDraft, setCheckoutDraft] = useState(null);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('kala_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kala_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kala_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(''), 3500);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  useEffect(() => {
    if (adminMode) return;
    const ids = ['brew', 'origins', 'menu', 'katalog', 'slowbar', 'footer'];
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('footer');
        return;
      }
      const y = window.scrollY + 180;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [adminMode]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showToast = (msg) => {
    setToastMsg(msg);
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.id === item.id && c.variant === item.variant,
      );
      if (idx >= 0) {
        return prev.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`${item.name} (${item.variant}) masuk ke keranjang.`);
  };

  const handleUpdateQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === idx ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );
  };

  const handleRemoveItem = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleProceedToPayment = (draft) => {
    setCartOpen(false);
    setCheckoutDraft(draft);
  };

  const handleConfirmPaid = (paymentMethod) => {
    const newOrder = {
      id: 'KALA-' + String(Date.now()).slice(-4),
      customer: checkoutDraft.customer,
      phone: checkoutDraft.phone,
      city: checkoutDraft.city,
      address: checkoutDraft.address,
      items: cart.map((c) => `${c.name} (${c.variant}) x${c.qty}`).join(', '),
      subtotal: checkoutDraft.subtotal,
      shippingCost: checkoutDraft.shippingCost,
      total: checkoutDraft.total,
      paymentMethod,
      status: 'Lunas (Terverifikasi)',
      createdAt: 'Baru saja',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCheckoutDraft(null);
    setTrackerOpen(true);
    showToast(
      `Pembayaran ${newOrder.id} via ${paymentMethod} berhasil diverifikasi (Lunas).`,
    );
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)),
    );
    showToast(`Status transaksi ${orderId} diperbarui: ${nextStatus}.`);
  };

  if (adminMode) {
    return (
      <>
        <AdminPanel
          products={products}
          orders={orders}
          reservations={reservations}
          onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
          onDeleteProduct={(id) =>
            setProducts((prev) => prev.filter((p) => p.id !== id))
          }
          onUpdateProductPrice={(id, nextPrice) =>
            setProducts((prev) =>
              prev.map((p) => (p.id === id ? { ...p, price: nextPrice } : p)),
            )
          }
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onBackToStore={() => setAdminMode(false)}
        />
        <TransactionToast
          toastMessage={toastMsg}
          onDismiss={() => setToastMsg('')}
        />
      </>
    );
  }

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const latestOrder = orders[0] || null;

  return (
    <div className="min-h-dvh bg-[#F2EAE0] text-[#241712] flex flex-col overflow-x-clip">
      <Navbar
        activeSection={activeSection}
        onScrollTo={scrollToSection}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAdmin={() => {
          setAdminMode(true);
          window.scrollTo({ top: 0 });
        }}
        latestOrder={latestOrder}
        onOpenTracker={() => setTrackerOpen(true)}
      />

      <main className="flex-1 space-y-4">
        <Hero onNavigate={scrollToSection} />
        <OriginExplorer />
        <CoffeeMenuBoard onAddToCart={handleAddToCart} />
        <ProductCatalog products={products} onAddToCart={handleAddToCart} />
        <SlowBarSection
          onReserve={(r) => {
            setReservations((prev) => [r, ...prev]);
            showToast(`Reservasi ${r.id} (${r.session}) tercatat.`);
          }}
        />
        <Footer />
      </main>

      <footer className="py-6 px-6 text-center text-xs text-[#241712]/60 border-t border-[#241712]/10 mt-6">
        © 2026 Kala Roastery. All rights reserved. • Paket Pro Preview (Katalog,
        Ongkir, Payment Gateway, Chat Admin &amp; Panel Admin)
      </footer>

      <CartCheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToPayment={handleProceedToPayment}
      />

      <PaymentGatewayModal
        checkoutDraft={checkoutDraft}
        onClose={() => setCheckoutDraft(null)}
        onConfirmPaid={handleConfirmPaid}
      />

      <TransactionTrackerModal
        order={trackerOpen ? latestOrder : null}
        onClose={() => setTrackerOpen(false)}
      />

      <TransactionToast
        toastMessage={toastMsg}
        onOpenTracker={latestOrder ? () => setTrackerOpen(true) : null}
        onDismiss={() => setToastMsg('')}
      />

      <LiveChatWidget />
    </div>
  );
}
