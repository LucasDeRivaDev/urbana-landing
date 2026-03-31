import { useState } from "react";
import { products, categorias } from "../data/products";
import ProductCard from "./ProductCard";

const VISIBLE = 4;
const CARD_W = 280;
const GAP = 24;

const ProductGrid = ({ onProductClick, toggleWishlist, isInWishlist }) => {
  const [categoriaActiva, setCategoriaActiva] = useState("todos");
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const productosFiltrados =
    categoriaActiva === "todos"
      ? products
      : products.filter((p) => p.categoria === categoriaActiva);

  const total = productosFiltrados.length;
  const maxIndex = Math.max(0, total - VISIBLE);

  const handleCategoria = (cat) => {
    setCategoriaActiva(cat);
    setIndex(0);
  };

  const goTo = (newIndex) => {
    if (animating) return;
    setAnimating(true);
    setIndex(newIndex);
    setTimeout(() => setAnimating(false), 400);
  };

  const prev = () => {
    // Si estamos en el primero → vamos al último
    goTo(index === 0 ? maxIndex : index - 1);
  };

  const next = () => {
    // Si estamos en el último → vamos al primero
    goTo(index >= maxIndex ? 0 : index + 1);
  };

  return (
    <section id="productos" style={styles.section}>
      <h2 style={styles.titulo}>Nuestra Colección</h2>

      {/* Filtros */}
      <div style={styles.filtros}>
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoria(cat)}
            style={{
              ...styles.filtroBtn,
              ...(categoriaActiva === cat ? styles.filtroActivo : {}),
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Carrusel */}
      <div style={styles.carouselWrapper}>
        {/* Flecha izquierda — siempre activa */}
        <button style={styles.arrow} onClick={prev}>‹</button>

        <div style={styles.overflow}>
          <div
            style={{
              ...styles.track,
              transform: `translateX(-${index * (CARD_W + GAP)}px)`,
            }}
          >
            {productosFiltrados.map((product) => (
              <div
                key={product.id}
                style={{ minWidth: `${CARD_W}px`, maxWidth: `${CARD_W}px` }}
              >
                <ProductCard
                  product={product}
                  onClick={() => onProductClick(product)}
                  toggleWishlist={toggleWishlist}
                  isInWishlist={isInWishlist}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Flecha derecha — siempre activa */}
        <button style={styles.arrow} onClick={next}>›</button>
      </div>

      {/* Dots */}
      <div style={styles.dots}>
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              ...styles.dot,
              background: i === index ? "#0a0a0a" : "#e0e0e0",
              width: i === index ? "24px" : "8px",
            }}
          />
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 20px",
  },
  titulo: {
    fontSize: "32px",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "32px",
    letterSpacing: "2px",
  },
  filtros: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "40px",
  },
  filtroBtn: {
    padding: "8px 20px",
    borderRadius: "30px",
    border: "1px solid #e0e0e0",
    background: "white",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  filtroActivo: {
    background: "#0a0a0a",
    color: "white",
    border: "1px solid #0a0a0a",
  },
  carouselWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  overflow: {
    overflow: "hidden",
    flex: 1,
  },
  track: {
    display: "flex",
    gap: `${GAP}px`,
    transition: "transform 0.4s ease",
  },
  arrow: {
    background: "white",
    border: "1px solid #e0e0e0",
    borderRadius: "50%",
    width: "48px",
    height: "48px",
    fontSize: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
    flexShrink: 0,
    transition: "all 0.2s",
    paddingBottom: "3px",
  },
  dots: {
    display: "flex",
    justifyContent: "center",
    gap: "6px",
    marginTop: "32px",
    alignItems: "center",
  },
  dot: {
    height: "8px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s",
  },
};

export default ProductGrid;