import React, { useState, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Preloader from '../components/layout/Preloader';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollProgress from '../components/common/ScrollProgress';
import ScrollToTop from '../components/layout/ScrollToTop';
import PageTransition from '../components/layout/PageTransition';
import Lightbox from '../components/common/Lightbox';
import AdminLayout from '../components/admin/AdminLayout';
import AdminAuthGuard from '../components/admin/AdminAuthGuard';
import CustomerAuthGuard from '../components/customer/CustomerAuthGuard';
import CustomCursor from '../components/common/CustomCursor';
import {
  PUBLIC_ROUTES,
  ADMIN_ROUTES,
  CUSTOMER_PORTAL_ROUTES,
  AdminLogin,
  CustomerPortalLayout,
} from './routes';

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isAdminRoute = location.pathname.startsWith('/admin') || location.pathname === '/login';
  const isCustomerPortalRoute = location.pathname.startsWith('/account/dashboard');

  if (isAdminRoute) {
    return (
      <Suspense fallback={null}>
        <Routes>
          <Route path="/login" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminAuthGuard>
                <AdminLayout />
              </AdminAuthGuard>
            }
          >
            {ADMIN_ROUTES.map(({ path, component: Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
          </Route>
        </Routes>
      </Suspense>
    );
  }

  if (isCustomerPortalRoute) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f6ecd9]" />}>
        <Routes>
          <Route
            path="/account/dashboard"
            element={
              <CustomerAuthGuard>
                <CustomerPortalLayout />
              </CustomerAuthGuard>
            }
          >
            {CUSTOMER_PORTAL_ROUTES.map(({ path, component: Component, index }) => (
              <Route
                key={path || 'overview'}
                index={index}
                path={path || undefined}
                element={<Component />}
              />
            ))}
          </Route>
        </Routes>
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen dark:bg-[#1C1C1C] bg-[#FAFDF2] dark:text-white text-[#0E0E0E] flex flex-col justify-between selection:bg-brand-orange selection:text-white transition-colors duration-300">
      <CustomCursor />
      {isLandingPage && !loadingComplete && (
        <Preloader
          onExitStart={() => window.dispatchEvent(new CustomEvent('ch:preloader-exit'))}
          onComplete={() => setLoadingComplete(true)}
        />
      )}

      <ScrollProgress />
      <ScrollToTop />
      <Navbar />

      <main className="flex-1 w-full">
        <PageTransition>
          <Suspense fallback={<div className="min-h-screen bg-[#f6ecd9]" />}>
            <Routes>
              {PUBLIC_ROUTES.map(({ path, component: Component }) => (
                <Route key={path} path={path} element={<Component />} />
              ))}
            </Routes>
          </Suspense>
        </PageTransition>
      </main>

      <Lightbox />
      <Footer />
    </div>
  );
}
