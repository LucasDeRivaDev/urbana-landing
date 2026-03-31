import { useState } from "react";
import { useWishlist } from "./hooks/useWishlist";
import TopBanner from "./components/TopBanner";
import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import Wishlist from "./components/Wishlist";
import Countdown from "./components/Countdown";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

const App = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showWishlist, setShowWishlist] = useState(false);
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();

  return (
    <>
      {/* Banner ticker superior — fijo arriba de todo */}
      <TopBanner />

      {/* Header — debajo del ticker */}
      <Header
        onCartOpen={() => setCartOpen(true)}
        onWishlistOpen={() => setShowWishlist(true)}
        wishlistCount={wishlist.length}
      />

      {/* Banner slider — margen para dejar espacio al ticker + header */}
      <div style={{ marginTop: "108px" }}>
        <Banner />
      </div>

      <Countdown />

      {showWishlist ? (
        <Wishlist
          wishlist={wishlist}
          onClose={() => setShowWishlist(false)}
          onProductClick={setSelectedProduct}
          toggleWishlist={toggleWishlist}
        />
      ) : (
        <ProductGrid
          onProductClick={setSelectedProduct}
          toggleWishlist={toggleWishlist}
          isInWishlist={isInWishlist}
        />
      )}

      <ContactForm />
      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          toggleWishlist={toggleWishlist}
          isInWishlist={isInWishlist}
        />
      )}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  );
};

export default App;