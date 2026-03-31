const Wishlist = ({ wishlist, onClose, onProductClick, toggleWishlist }) => {
  return (
    <section style={styles.section}>
      <div style={styles.header}>
        <h2 style={styles.titulo}>Mi Wishlist ❤️</h2>
        <button style={styles.backBtn} onClick={onClose}>
          ← Volver a la tienda
        </button>
      </div>

      {wishlist.length === 0 ? (
        <div style={styles.empty}>
          <p style={{ fontSize: "64px" }}>🤍</p>
          <p style={{ fontSize: "18px", color: "#666" }}>
            Tu wishlist está vacía
          </p>
          <button style={styles.btnVolver} onClick={onClose}>
            Explorar productos
          </button>
        </div>
      ) : (
        <div style={styles.grid}>
          {wishlist.map((product) => (
            <div key={product.id} style={styles.card}>
              <img
                src={product.imagen}
                alt={product.nombre}
                style={styles.imagen}
                onClick={() => onProductClick(product)}
              />
              <div style={styles.info}>
                <h3 style={styles.nombre}>{product.nombre}</h3>
                <p style={styles.precio}>
                  ${product.precio.toLocaleString("es-AR")}
                </p>
                <div style={styles.botones}>
                  <button
                    style={styles.verBtn}
                    onClick={() => onProductClick(product)}
                  >
                    Ver producto
                  </button>
                  <button
                    style={styles.removeBtn}
                    onClick={() => toggleWishlist(product)}
                  >
                    Quitar ❤️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const styles = {
  section: { maxWidth: "1200px", margin: "0 auto", padding: "60px 20px" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "40px",
  },
  titulo: { fontSize: "32px", fontWeight: "700" },
  backBtn: {
    background: "none",
    color: "#c8a96e",
    fontSize: "14px",
    fontWeight: "600",
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
    padding: "80px 0",
  },
  btnVolver: {
    padding: "12px 32px",
    background: "#0a0a0a",
    color: "white",
    borderRadius: "30px",
    fontSize: "14px",
    fontWeight: "600",
    marginTop: "8px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "24px",
  },
  card: {
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    background: "white",
  },
  imagen: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    cursor: "pointer",
  },
  info: { padding: "16px" },
  nombre: { fontSize: "15px", fontWeight: "600", marginBottom: "8px" },
  precio: { fontSize: "18px", fontWeight: "700", color: "#c8a96e", marginBottom: "12px" },
  botones: { display: "flex", gap: "8px" },
  verBtn: {
    flex: 1,
    padding: "10px",
    background: "#0a0a0a",
    color: "white",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
  },
  removeBtn: {
    padding: "10px 14px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    background: "white",
    fontSize: "13px",
  },
};

export default Wishlist;