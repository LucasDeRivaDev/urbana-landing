const ProductCard = ({ product, onClick, toggleWishlist, isInWishlist }) => {
  const enWishlist = isInWishlist(product.id);

  return (
    <div style={styles.card}>
      {/* Imagen con botón de wishlist encima */}
      <div style={styles.imageContainer}>
        <img
          src={product.imagen}
          alt={product.nombre}
          style={styles.imagen}
        />
        <button
          style={styles.wishBtn}
          onClick={(e) => {
            e.stopPropagation(); // Evita que se abra el modal al clickear el corazón
            toggleWishlist(product);
          }}
        >
          {enWishlist ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Info del producto */}
      <div style={styles.info}>
        <p style={styles.categoria}>{product.categoria}</p>
        <h3 style={styles.nombre}>{product.nombre}</h3>
        <p style={styles.precio}>${product.precio.toLocaleString("es-AR")}</p>

        <button style={styles.verBtn} onClick={onClick}>
          Ver producto
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    transition: "transform 0.3s, box-shadow 0.3s",
    background: "white",
    cursor: "pointer",
  },
  imageContainer: {
    position: "relative",
    height: "280px",
    overflow: "hidden",
  },
  imagen: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.4s",
  },
  wishBtn: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "white",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    fontSize: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: "16px",
  },
  categoria: {
    fontSize: "11px",
    color: "#c8a96e",
    fontWeight: "600",
    letterSpacing: "1px",
    textTransform: "uppercase",
    marginBottom: "4px",
  },
  nombre: {
    fontSize: "15px",
    fontWeight: "600",
    marginBottom: "8px",
    color: "#0a0a0a",
  },
  precio: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0a0a0a",
    marginBottom: "12px",
  },
  verBtn: {
    width: "100%",
    padding: "10px",
    background: "#0a0a0a",
    color: "white",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    transition: "background 0.3s",
  },
};

export default ProductCard;