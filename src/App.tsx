import React, { useState, useEffect } from 'react';
import { PACK_OPTIONS } from './config/siteConfig';
import { OrderRecord, PackOption } from './types/order';
import {
  deleteOrderById,
  loadOrders,
  saveOrder,
  updateOrder,
} from './utils/orderUtils';
import { Header } from './components/Header';
import { HomeBanner } from './components/HomeBanner';
import { HeroProduct } from './components/HeroProduct';
import { BenefitsSection } from './components/BenefitsSection';
import { IngredientsSection } from './components/IngredientsSection';
import { RitualSection } from './components/RitualSection';
import { ReviewsSection } from './components/ReviewsSection';
import { TrackOrderSection } from './components/TrackOrderSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CheckoutModal } from './components/CheckoutModal';
import { PolicyKey, PolicyModal } from './components/PolicyModal';
import { AdminPage } from './components/AdminPage';

function isAdminRoute(): boolean {
  return (
    window.location.pathname.replace(/\/+$/, '') === '/admin' ||
    window.location.hash === '#admin'
  );
}

export function App() {
  const [selectedPack, setSelectedPack] = useState<PackOption>(PACK_OPTIONS[0]); // Default: 30 Days (7 Days Results Guarantee)
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [activeTrackingId, setActiveTrackingId] = useState('');
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);
  const [showAdmin, setShowAdmin] = useState<boolean>(() => isAdminRoute());

  useEffect(() => {
    setOrders(loadOrders());
    const syncRoute = () => setShowAdmin(isAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setShowAdmin(true);
    window.scrollTo({ top: 0 });
  };

  const closeAdmin = () => {
    window.history.pushState({}, '', '/');
    setShowAdmin(false);
    window.scrollTo({ top: 0 });
  };

  const handleOrderCreated = (newOrder: OrderRecord) => {
    const updated = saveOrder(newOrder);
    setOrders(updated);
    setActiveTrackingId(newOrder.trackingId);
  };

  const handleOrderUpdated = (updatedOrder: OrderRecord) => {
    setOrders(updateOrder(updatedOrder));
  };

  const handleOrderDeleted = (trackingId: string) => {
    setOrders(deleteOrderById(trackingId));
  };

  if (showAdmin) {
    return (
      <AdminPage
        orders={orders}
        onBackToStore={closeAdmin}
        onUpdateOrder={handleOrderUpdated}
        onDeleteOrder={handleOrderDeleted}
        onCreateOrder={handleOrderCreated}
      />
    );
  }

  const scrollToTrackSection = (trackingId?: string) => {
    if (trackingId) {
      setActiveTrackingId(trackingId);
    }
    const el = document.getElementById('track-order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-espresso">
      <Header
        orderCount={orders.length}
        onOrderClick={() => setCheckoutOpen(true)}
        onTrackClick={() => scrollToTrackSection()}
      />

      <main className="flex-1">
        <HomeBanner
          onSelectPackAndOrder={(pack) => {
            setSelectedPack(pack);
            setCheckoutOpen(true);
          }}
          onOrderClick={() => setCheckoutOpen(true)}
        />

        <HeroProduct
          selectedPack={selectedPack}
          onSelectPack={setSelectedPack}
          onOrderNow={() => setCheckoutOpen(true)}
          onTrackClick={() => scrollToTrackSection()}
        />

        {/* Reviews placed directly beneath the product per client request */}
        <ReviewsSection />

        <BenefitsSection />

        <IngredientsSection />

        <RitualSection onOrderClick={() => setCheckoutOpen(true)} />

        <TrackOrderSection
          orders={orders}
          activeTrackingId={activeTrackingId}
          onSearchChange={setActiveTrackingId}
        />

        <FaqSection />
      </main>

      <Footer
        onOrderClick={() => setCheckoutOpen(true)}
        onTrackClick={() => scrollToTrackSection()}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
        onOpenAdmin={openAdmin}
      />

      <MobileStickyBar
        selectedPack={selectedPack}
        onOrderClick={() => setCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        selectedPack={selectedPack}
        onSelectPack={setSelectedPack}
        onClose={() => setCheckoutOpen(false)}
        onOrderCreated={handleOrderCreated}
        onTrackOrder={(id) => scrollToTrackSection(id)}
      />

      <PolicyModal
        policy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}

export default App;
