import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Breadcrumbs } from "./components/Breadcrumbs";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CategoryPlaceholder from "./pages/CategoryPlaceholder";
import AllProductsPage from "./pages/AllProductsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <Breadcrumbs />
    <main className="flex-1 pt-16">{children}</main>
    <Footer />
  </div>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/contato" element={<Contact />} />
              <Route
                path="/masculino"
                element={<CategoryPlaceholder category="masculino" />}
              />
              <Route
                path="/feminino"
                element={<CategoryPlaceholder category="feminino" />}
              />
              <Route
                path="/acessorios"
                element={<CategoryPlaceholder category="acessorios" />}
              />
              <Route
                path="/masculino/:subcategory"
                element={<CategoryPlaceholder category="masculino" />}
              />
              <Route
                path="/feminino/:subcategory"
                element={<CategoryPlaceholder category="feminino" />}
              />
              <Route
                path="/acessorios/:subcategory"
                element={<CategoryPlaceholder category="acessorios" />}
              />
              <Route path="/produtos" element={<AllProductsPage />} />
              <Route
                path="/politica-troca"
                element={
                  <CategoryPlaceholder
                    category="policy"
                    title="Política de Troca"
                  />
                }
              />
              <Route
                path="/politica-privacidade"
                element={
                  <CategoryPlaceholder
                    category="policy"
                    title="Política de Privacidade"
                  />
                }
              />
              <Route
                path="/termos-uso"
                element={
                  <CategoryPlaceholder
                    category="policy"
                    title="Termos de Uso"
                  />
                }
              />
              <Route
                path="/faq"
                element={<CategoryPlaceholder category="policy" title="FAQ" />}
              />
              <Route
                path="/cookies"
                element={
                  <CategoryPlaceholder
                    category="policy"
                    title="Política de Cookies"
                  />
                }
              />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
