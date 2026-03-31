const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <h2 style={styles.logo}>URBANA</h2>
        <p style={styles.slogan}>Moda urbana para cada día</p>
        <div style={styles.links}>
          <a href="#productos" style={styles.link}>Productos</a>
          <a href="#contacto" style={styles.link}>Contacto</a>
        </div>
        <p style={styles.copy}>
          © 2026 URBANA. Desarrollado por <a href="https://github.com/LucasDeRivaDev" target="_blank" rel="noreferrer" style={{ color: "#c8a96e" }}>Lucas De Rivia</a>
        </p>
      </div>
    </footer>
  );
};

const styles = {
  footer: { background: "#0a0a0a", color: "white", padding: "60px 20px 30px" },
  container: { maxWidth: "1200px", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" },
  logo: { fontSize: "28px", fontWeight: "700", letterSpacing: "6px" },
  slogan: { color: "#999", fontSize: "14px" },
  links: { display: "flex", gap: "32px" },
  link: { color: "#ccc", fontSize: "14px" },
  copy: { color: "#666", fontSize: "12px", marginTop: "16px", paddingTop: "16px", borderTop: "1px solid #222", width: "100%" },
};

export default Footer;