import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200",
    titulo: "Nueva Colección",
    subtitulo: "Primavera — Verano 2026",
  },
  {
    imagen: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200",
    titulo: "Estilo Urbano",
    subtitulo: "Prendas para el día a día",
  },
  {
    imagen: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200",
    titulo: "Descuentos Especiales",
    subtitulo: "Todos los domingos — 20% OFF",
  },
];

const Banner = () => {
  return (
    <div style={{ marginTop: "70px" }}>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        style={{ height: "500px" }}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div style={{ ...styles.slide, backgroundImage: `url(${slide.imagen})` }}>
              <div style={styles.overlay}>
                <h2 style={styles.titulo}>{slide.titulo}</h2>
                <p style={styles.subtitulo}>{slide.subtitulo}</p>
                <button style={styles.btn}>Ver colección</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

const styles = {
  slide: {
    height: "500px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    background: "rgba(0,0,0,0.45)",
    padding: "48px 64px",
    textAlign: "center",
    borderRadius: "12px",
  },
  titulo: {
    color: "white",
    fontSize: "48px",
    fontWeight: "700",
    letterSpacing: "3px",
    marginBottom: "12px",
  },
  subtitulo: {
    color: "#c8a96e",
    fontSize: "18px",
    marginBottom: "24px",
    letterSpacing: "1px",
  },
  btn: {
    background: "#c8a96e",
    color: "white",
    padding: "12px 32px",
    borderRadius: "30px",
    fontSize: "14px",
    fontWeight: "600",
    letterSpacing: "1px",
    cursor: "pointer",
    border: "none",
  },
};

export default Banner;