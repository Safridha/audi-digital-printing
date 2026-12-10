import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./sections/Footer/Footer";

import Hero from "./sections/Hero/hero";
import Services from "./sections/Services/Services";
import Advantages from "./sections/Advantages/Advantages";
import Portfolio from "./pages/Portfolio";
import OrderSteps from "./sections/OrderSteps/OrderSteps";

import { MessageCircle } from "lucide-react";

const ProductDetail = lazy(() => import("./pages/ProductDetail"));


function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <MobileWhatsAppCTA />
    </>
  );
}

function MobileWhatsAppCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[998] border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <a
        href="https://wa.me/6282241823895"
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto flex min-h-12 max-w-7xl items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <MessageCircle size={18} aria-hidden="true" />
        Pesan atau konsultasi via WhatsApp
      </a>
    </div>
  );
}


function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Advantages />
      <Portfolio />
      <OrderSteps />
    </>
  );
}


export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />


        <Route
          path="/produk/:slug"
          element={
            <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
              <Navbar />
              <main>
                <Suspense
                  fallback={
                    <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
                      Memuat detail produk...
                    </div>
                  }
                >
                  <ProductDetail />
                </Suspense>
              </main>
              <MobileWhatsAppCTA />
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}