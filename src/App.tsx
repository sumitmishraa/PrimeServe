import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PageLayout } from './components/layout/PageLayout';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProPlanPage } from './pages/ProPlanPage';
import { CareersPage } from './pages/CareersPage';
import { CreditTermsPage } from './pages/CreditTermsPage';
import { CreditApplicationPage } from './pages/CreditApplicationPage';
import { ComponentShowcase } from './pages/ComponentShowcase';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import './styles/tokens.css';
import './styles/globals.css';

function ProductPage() {
  return <div style={{ padding: '2rem' }}>Product Detail Page — Coming Day 8–9</div>;
}

function NotFound() {
  return <div style={{ padding: '2rem' }}>404 — Page Not Found</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<CatalogPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pro" element={<ProPlanPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/credit-info" element={<CreditTermsPage />} />
          <Route path="/apply-credit" element={<CreditApplicationPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/showcase" element={<ComponentShowcase />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
