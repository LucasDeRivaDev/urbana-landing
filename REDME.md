# 🛍️ URBANA — Tienda de Ropa Online

Tienda de ropa online completa con carrito funcional, wishlist, filtros por categoría y automatización de formulario conectada a Gmail y Google Sheets mediante n8n.

🔗 **[Ver demo en vivo](https://urbana-landing.vercel.app)**

---

## 📸 Preview

> *Landing page con productos, carrito lateral, wishlist persistente y banner animado con countdown de descuento.*

---

## ✨ Funcionalidades

- 🛒 **Carrito funcional** — agregar, eliminar y actualizar cantidades
- 👕 **Selector de talles** — S, M, L, XL por producto
- ❤️ **Wishlist** persistente con `localStorage`
- 🔍 **Filtros por categoría** — remeras, pantalones, accesorios, etc.
- 🖼️ **Modal de producto** con galería y descripción detallada
- 🎠 **Banner animado** con Swiper.js
- ⏳ **Countdown con descuento automático** los domingos
- 📬 **Formulario de contacto** con doble automatización vía **n8n**:
  - ✉️ Envío automático de email a Gmail
  - 📊 Registro automático de leads en Google Sheets

---

## 🛠️ Stack tecnológico

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 | Estilos, animaciones y responsive |
| JavaScript Vanilla | Carrito, wishlist, filtros, countdown |
| Swiper.js | Banner animado |
| n8n | Automatización: webhook → Gmail + Google Sheets |
| Vercel | Deploy y hosting |

---

## 🤖 Automatización con n8n

El formulario de contacto está conectado a un workflow de **n8n Cloud** que ejecuta dos acciones simultáneas con un solo envío:

```
Formulario → Webhook n8n → Gmail (notificación al admin)
                        → Google Sheets (registro del lead)
```

### Flujo del workflow

```
[Webhook] → [Send a message - Gmail] → [Append row in sheet - Google Sheets] → [Respond to Webhook]
```

### Variables enviadas desde el formulario

```javascript
{
  nombre: "Nombre del cliente",
  email: "email@ejemplo.com",
  mensaje: "Consulta del cliente"
}
```

---

## 🚀 Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/LucasDeRivaDev/urbana-landing.git

# Entrar al directorio
cd urbana-landing

# Abrir con Live Server en VS Code
# Click derecho en index.html → Open with Live Server
```

> No requiere instalación de dependencias. Swiper.js se carga desde CDN.

---

## 📁 Estructura del proyecto

```
urbana-landing/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos y responsive
└── js/
    └── main.js         # Carrito, wishlist, filtros, countdown, webhook n8n
```

---

## 🔧 Configuración del webhook

Para conectar tu propio workflow de n8n, reemplazá la URL en `main.js`:

```javascript
const WEBHOOK_URL = "https://TU-INSTANCIA.app.n8n.cloud/webhook/TU-PATH";
```

---

## 📦 Deploy

El proyecto está desplegado en **Vercel** con deploy automático en cada push a `main`.

```bash
git add .
git commit -m "feat: descripción del cambio"
git push origin main
# Vercel despliega automáticamente
```

---

## 👨‍💻 Autor

**Lucas De Rivia** — Desarrollador Web Frontend  
📍 Santo Tomé, Santa Fe, Argentina  
🐙 [github.com/LucasDeRivaDev](https://github.com/LucasDeRivaDev)

---

## 📄 Licencia

MIT — libre para usar con atribución.