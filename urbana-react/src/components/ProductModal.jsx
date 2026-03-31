import { useState } from "react";
import { useCart } from "../context/CartContext";

const ProductModal = ({ product, onClose, toggleWishlist, isInWishlist }) => {
  const [talleSeleccionado, setTalleSeleccionado] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const { addItem } = useCart();

  const handleAgregar = () => {
    if (!talleSeleccionado) {
      setMensaje("⚠️ Seleccioná un talle");
      return;
    }
    addItem(product, talleSeleccionado);
    setMensaje("✅ ¡Agregado al carrito!");
    setTimeout(() => setMensaje(""), 2000);
  };

  return (
    <>
      {/* Overlay oscuro detrás del modal */}
      <div className="overlay" onClick={onClose} />

      {/* Modal */}
      <div style={styles.modal}>
        {/* Botón cerrar */}
        <button style={styles.closeBtn} onClick={onClose}>✕</button>

        <div style={styles.content}>
          {/* Imagen */}
          <img src={product.imagen} alt={product.nombre} style={styles.imagen} />

          {/* Info */}
          <div style={styles.info}>
            <p style={styles.categoria}>{product.categoria}</p>
            <h2 style={styles.nombre}>{product.nombre}</h2>
            <p style={styles.precio}>${product.precio.toLocaleString("es-AR")}</p>
            <p style={styles.descripcion}>{product.descripcion}</p>

            {/* Selector de talles */}
            <div style={styles.tallesContainer}>
              <p style={styles.label}>Seleccioná tu talle:</p>
              <div style={styles.talles}>
                {product.talles.map((talle) => (
                  <button
                    key={talle}
                    onClick={() => setTalleSeleccionado(talle)}
                    style={{
                      ...styles.talleBtn,
                      ...(talleSeleccionado === talle ? styles.talleActivo : {}),
                    }}
                  >
                    {talle}
                  </button>
                ))}
              </div>
            </div>

            {/* Mensaje de feedback */}
            {mensaje && <p style={styles.mensaje}>{mensaje}</p>}

            {/* Botones */}
            <div style={styles.botones}>
              <button style={styles.agregarBtn} onClick={handleAgregar}>
                Agregar al carrito
              </button>
              <button
                style={styles.wishBtn}
                onClick={() => toggleWishlist(product)}
              >
                {isInWishlist(product.id) ? "❤️ En wishlist" : "🤍 Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const styles = {
  modal: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "white",
    borderRadius: "16px",
    width: "90%",
    maxWidth: "800px",
    maxHeight: "90vh",
    overflowY: "auto",
    zIndex: 200,
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },
  closeBtn: {
    position: "absolute",
    top: "16px",
    right: "16px",
    background: "#f5f5f5",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    fontSize: "16px",
    zIndex: 10,
  },
  content: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "32px",
    padding: "32px",
  },
  imagen: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    borderRadius: "12px",
  },
  info: { display: "flex", flexDirection: "column", gap: "12px" },
  categoria: {
    fontSize: "11px",
    color: "#c8a96e",
    fontWeight: "600",
    letterSpacing: "1px",
    textTransform: "uppercase",
  },
  nombre: { fontSize: "24px", fontWeight: "700" },
  precio: { fontSize: "28px", fontWeight: "700", color: "#c8a96e" },
  descripcion: { fontSize: "14px", color: "#666", lineHeight: "1.6" },
  label: { fontSize: "13px", fontWeight: "600", marginBottom: "8px" },
  tallesContainer: { marginTop: "8px" },
  talles: { display: "flex", gap: "8px", flexWrap: "wrap" },
  talleBtn: {
    padding: "8px 16px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    background: "white",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s",
  },
  talleActivo: {
    background: "#0a0a0a",
    color: "white",
    border: "1px solid #0a0a0a",
  },
  mensaje: { fontSize: "13px", fontWeight: "500", color: "#c8a96e" },
  botones: { display: "flex", gap: "12px", marginTop: "8px" },
  agregarBtn: {
    flex: 1,
    padding: "14px",
    background: "#0a0a0a",
    color: "white",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "600",
  },
  wishBtn: {
    padding: "14px 20px",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    background: "white",
    fontSize: "14px",
  },
};

export default ProductModal;