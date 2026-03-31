import { useCart } from "../context/CartContext";

const Header = ({ onCartOpen, onWishlistOpen, wishlistCount }) => {
  // Traemos totalItems del contexto global del carrito
  const { totalItems } = useCart();

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <h1 style={styles.logo}>URBANA</h1>

        {/* Navegación */}
        <nav style={styles.nav}>
          <a href="#productos" style={styles.navLink}>Productos</a>
          <a href="#contacto" style={styles.navLink}>Contacto</a>
        </nav>

        {/* Íconos de acción */}
        <div style={styles.actions}>
          {/* Wishlist */}
          <button style={styles.iconBtn} onClick={onWishlistOpen}>
            ♡
            {wishlistCount > 0 && (
              <span style={styles.badge}>{wishlistCount}</span>
            )}
          </button>

          {/* Carrito */}
          <button style={styles.iconBtn} onClick={onCartOpen}>
            🛒
            {totalItems > 0 && (
              <span style={styles.badge}>{totalItems}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    position: "fixed",
    top: "38px",
    left: 0,
    right: 0,
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #e0e0e0",
    zIndex: 50,
    height: "70px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    fontSize: "24px",
    fontWeight: "700",
    letterSpacing: "4px",
    color: "#0a0a0a",
  },
  nav: {
    display: "flex",
    gap: "32px",
  },
  navLink: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#333",
    transition: "color 0.3s",
  },
  actions: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
  iconBtn: {
    background: "none",
    fontSize: "22px",
    position: "relative",
    padding: "4px",
  },
  badge: {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    background: "#c8a96e",
    color: "white",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    fontSize: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
  },
};

export default Header;