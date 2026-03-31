import { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [estado, setEstado] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEstado("loading");

    try {
      // La URL viene del .env — nunca hardcodeada
      const res = await fetch(import.meta.env.VITE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setEstado("success");
        setForm({ nombre: "", email: "", mensaje: "" });
      } else {
        setEstado("error");
      }
    } catch {
      setEstado("error");
    }
  };

  return (
    <section id="contacto" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.titulo}>Contacto</h2>
        <p style={styles.subtitulo}>
          ¿Tenés alguna consulta? Escribinos y te respondemos pronto.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="nombre"
            placeholder="Tu nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="email"
            type="email"
            placeholder="Tu email"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <textarea
            name="mensaje"
            placeholder="Tu mensaje"
            value={form.mensaje}
            onChange={handleChange}
            required
            rows={5}
            style={{ ...styles.input, resize: "vertical" }}
          />

          <button
            type="submit"
            style={styles.btn}
            disabled={estado === "loading"}
          >
            {estado === "loading" ? "Enviando..." : "Enviar mensaje"}
          </button>

          {estado === "success" && (
            <p style={{ color: "#c8a96e", textAlign: "center", fontWeight: "600" }}>
              ✅ ¡Mensaje enviado! Te contactamos pronto.
            </p>
          )}
          {estado === "error" && (
            <p style={{ color: "red", textAlign: "center" }}>
              ❌ Hubo un error. Intentá de nuevo.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

const styles = {
  section: {
    background: "#f5f5f5",
    padding: "80px 20px",
  },
  container: {
    maxWidth: "600px",
    margin: "0 auto",
  },
  titulo: {
    fontSize: "32px",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "12px",
    letterSpacing: "2px",
  },
  subtitulo: {
    textAlign: "center",
    color: "#666",
    marginBottom: "40px",
    fontSize: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  input: {
    padding: "14px 18px",
    borderRadius: "10px",
    border: "1px solid #e0e0e0",
    fontSize: "14px",
    fontFamily: "Poppins, sans-serif",
    outline: "none",
    background: "white",
    transition: "border 0.3s",
  },
  btn: {
    padding: "16px",
    background: "#0a0a0a",
    color: "white",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    transition: "background 0.3s",
  },
};

export default ContactForm;