import { useState, useEffect } from "react";

const getTimeUntilSunday = () => {
  const now = new Date();
  const day = now.getDay(); // 0=domingo, 1=lunes...
  const isSunday = day === 0;

  if (isSunday) return { active: true };

  // Días hasta el próximo domingo
  const daysUntil = 7 - day;
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntil);
  nextSunday.setHours(0, 0, 0, 0);

  const diff = nextSunday - now;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { active: false, hours, minutes, seconds };
};

const Countdown = () => {
  const [time, setTime] = useState(getTimeUntilSunday());

  // useEffect — corre un intervalo cada 1 segundo para actualizar el reloj
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeUntilSunday());
    }, 1000);

    // Cleanup: limpia el intervalo cuando el componente se desmonta
    return () => clearInterval(interval);
  }, []);

  if (time.active) {
    return (
      <div style={{ ...styles.banner, background: "#c8a96e" }}>
        <span style={styles.text}>🎉 ¡HOY ES DOMINGO! 20% OFF en toda la tienda — Código: URBANA20</span>
      </div>
    );
  }

  return (
    <div style={styles.banner}>
      <span style={styles.text}>
        🛍️ Próximo descuento del 20% en:{" "}
        <strong>
          {String(time.hours).padStart(2, "0")}h{" "}
          {String(time.minutes).padStart(2, "0")}m{" "}
          {String(time.seconds).padStart(2, "0")}s
        </strong>
      </span>
    </div>
  );
};

const styles = {
  banner: {
    background: "#0a0a0a",
    color: "white",
    textAlign: "center",
    padding: "12px 20px",
  },
  text: {
    fontSize: "14px",
    letterSpacing: "0.5px",
  },
};

export default Countdown;