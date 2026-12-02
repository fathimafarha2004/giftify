import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import GiftFinderModal from './components/GiftFinderModal';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import BouquetsPage from './pages/BouquetsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OccasionsPage from './pages/OccasionsPage';
import PersonalizePage from './pages/PersonalizePage';
import GiftFinderPage from './pages/GiftFinderPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import AuthPage from './pages/AuthPage';
import AccountPage from './pages/AccountPage';
import OrdersPage from './pages/OrdersPage';
import WishlistPage from './pages/WishlistPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import {
  FaqPage,
  DeliveryInfoPage,
  ReturnPolicyPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/PolicyPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ToastContainer() {
  const { toasts } = useStore();
  if (!toasts.length) return null;
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item ${t.tone}`}>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route
            path="/cosmetics"
            element={
              <ShopPage
                presetCategory="cosmetics"
                title="Cosmetics & Beauty"
                subtitle="Sri Lankan Ayurveda & international skincare, lipsticks, makeup, perfumes, hair care & men's grooming."
              />
            }
          />
          <Route
            path="/chocolates"
            element={
              <ShopPage
                presetCategory="chocolates"
                title="Chocolates & Sweet Hampers"
                subtitle="Ferrero Rocher, Lindt, Kandos, and small-batch Sri Lankan artisan truffles."
              />
            }
          />
          <Route path="/bouquets" element={<BouquetsPage />} />
          <Route
            path="/gifts/men"
            element={
              <ShopPage
                presetRecipient="men"
                title="Gifts for Men"
                subtitle="Chronograph watches, genuine leather wallets, colognes, shirts, grooming sets & custom mugs."
              />
            }
          />
          <Route
            path="/gifts/ladies"
            element={
              <ShopPage
                presetRecipient="women"
                title="Gifts for Ladies"
                subtitle="Pastel handbags, watches, jewellery, dresses, cosmetics, teddy bears, roses & chocolate bouquets."
              />
            }
          />
          <Route
            path="/gifts/common"
            element={
              <ShopPage
                presetCategory="common-gifts"
                title="Common & Celebration Gifts"
                subtitle="Thoughtful tea hampers, scented candles, and keepsake boxes suitable for any recipient."
              />
            }
          />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/occasions" element={<OccasionsPage />} />
          <Route path="/occasions/:slug" element={<OccasionsPage />} />
          <Route path="/personalize" element={<PersonalizePage />} />
          <Route path="/gift-finder" element={<GiftFinderPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/delivery-info" element={<DeliveryInfoPage />} />
          <Route path="/returns" element={<ReturnPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <QuickViewModal />
      <CartDrawer />
      <GiftFinderModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}
