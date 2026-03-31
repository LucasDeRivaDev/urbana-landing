const items = [
  "🚚 Envío gratis en compras mayores a $30.000",
  "✨ Nueva colección disponible",
  "🎁 20% OFF todos los domingos",
  "💳 Hasta 6 cuotas sin interés con MercadoPago",
  "📦 Cambios y devoluciones gratis",
  "🔥 Liquidación de temporada — hasta 40% OFF",
];

const TopBanner = () => (
  <div style={styles.wrapper}>
    <div style={styles.track}>
      {[...items, ...items].map((item, i) => (
        <span key={i} style={styles.item}>
          {item}
          <span style={styles.dot}>·</span>
        </span>
      ))}
    </div>
  </div>
);

const styles = {
  wrapper: {
    background: "#0a0a0a",
    color: "white",
    overflow: "hidden",
    height: "38px",
    display: "flex",
    alignItems: "center",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 60,
  },
  track: {
    display: "flex",
    alignItems: "center",
    animation: "ticker 35s linear infinite",
    willChange: "transform",
  },
  item: {
    fontSize: "12px",
    fontWeight: "500",
    letterSpacing: "0.5px",
    whiteSpace: "nowrap",
    display: "flex",
    alignItems: "center",
  },
  dot: {
    color: "#c8a96e",
    fontWeight: "700",
    margin: "0 20px",
  },
};

export default TopBanner;