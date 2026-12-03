import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductsContextProvider from "./contexts/ProductsContext";
import ProgressContextProvider from "./contexts/ProgressContext";
import CartContextProvider from "./contexts/CartContext";
import ScrollToTop from "./components/ScrollToTop";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import LandingPage from "./pages/LandingPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetail from "./pages/ProductDetail";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <ProductsContextProvider>
        <ProgressContextProvider>
          <CartContextProvider>
            <ScrollToTop />
            <a href="#main" className="skip-link">
              Skip to main content
            </a>

            <AnnouncementBar />
            <Header />

            <main id="main">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:pId" element={<ProductDetail />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>

            <Footer />
            <Cart />
            <Checkout />
          </CartContextProvider>
        </ProgressContextProvider>
      </ProductsContextProvider>
    </BrowserRouter>
  );
}

export default App;
