import { useCart } from "../context/CartContext";

const CartDrawer = ({ onClose }) => {
  const { cart, removeItem, updateQty, total, clearCart } = useCart();

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div style={styles.drawer}>
        {/* Header del drawer */}
        <div style={styles.header}>
          <h2 style={styles.titulo}>Tu Carrito</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Lista de items */}
        <div style={styles.items}>
          {cart.length === 0 ? (
            <div style={styles.empty}>
              <p style={{ fontSize: "48px" }}>🛒</p>
              <p>Tu carrito está vacío</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.talle}`} style={styles.item}>
                <img src={item.imagen} alt={item.nombre} style={styles.itemImg} />
                <div style={styles.itemInfo}>
                  <p style={styles.itemNombre}>{item.nombre}</p>
                  <p style={styles.itemTalle}>Talle: {item.talle}</p>
                  <p style={styles.itemPrecio}>
                    ${(item.precio * item.cantidad).toLocaleString("es-AR")}
                  </p>
                  {/* Control de cantidad */}
                  <div style={styles.qty}>
                    <button
                      style={styles.qtyBtn}
                      onClick={() =>
                        item.cantidad === 1
                          ? removeItem(item.id, item.talle)
                          : updateQty(item.id, item.talle, item.cantidad - 1)
                      }
                    >
                      −
                    </button>
                    <span style={styles.qtyNum}>{item.cantidad}</span>
                    <button
                      style={styles.qtyBtn}
                      onClick={() => updateQty(item.id, item.talle, item.cantidad + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  style={styles.deleteBtn}
                  onClick={() => removeItem(item.id, item.talle)}
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer con total y botón de pago */}
        {cart.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total:</span>
              <span style={styles.totalAmount}>
                ${total.toLocaleString("es-AR")}
              </span>
            </div>
            <button style={styles.checkoutBtn}>
              Iniciar pago con MercadoPago
            </button>
            <button style={styles.clearBtn} onClick={clearCart}>
              Vaciar carrito
            </button>
          </div>
        )}
      </div>
    </>
  );
};

const styles = {
  drawer: {
    position: "fixed",
    top: 0,
    right: 0,
    width: "420px",
    height: "100vh",
    background: "white",
    zIndex: 200,
    display: "flex",
    flexDirection: "column",
    boxShadow: "-4px 0 30px rgba(0,0,0,0.15)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px",
    borderBottom: "1px solid #e0e0e0",
  },
  titulo: { fontSize: "20px", fontWeight: "700" },
  closeBtn: { background: "none", fontSize: "20px" },
  items: { flex: 1, overflowY: "auto", padding: "16px 24px" },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "200px",
    gap: "12px",
    color: "#999",
  },
  item: {
    display: "flex",
    gap: "12px",
    padding: "16px 0",
    borderBottom: "1px solid #f0f0f0",
    alignItems: "center",
  },
  itemImg: {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  itemInfo: { flex: 1 },
  itemNombre: { fontSize: "14px", fontWeight: "600", marginBottom: "4px" },
  itemTalle: { fontSize: "12px", color: "#999", marginBottom: "4px" },
  itemPrecio: { fontSize: "15px", fontWeight: "700", color: "#c8a96e" },
  qty: { display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" },
  qtyBtn: {
    width: "28px",
    height: "28px",
    borderRadius: "6px",
    background: "#f5f5f5",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyNum: { fontSize: "14px", fontWeight: "600", minWidth: "20px", textAlign: "center" },
  deleteBtn: { background: "none", fontSize: "18px", padding: "4px" },
  footer: {
    padding: "20px 24px",
    borderTop: "1px solid #e0e0e0",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: { fontSize: "16px", fontWeight: "600" },
  totalAmount: { fontSize: "24px", fontWeight: "700", color: "#c8a96e" },
  checkoutBtn: {
    padding: "16px",
    background: "#009ee3",
    color: "white",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },
  clearBtn: {
    padding: "10px",
    background: "none",
    color: "#999",
    fontSize: "13px",
    textDecoration: "underline",
  },
};

export default CartDrawer;