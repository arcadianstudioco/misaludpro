# 🏃 Quick Start - Landing Page

## ⚡ 3 pasos para correr la landing page

### Paso 1: Acceder a la carpeta
```bash
cd landing
```

### Paso 2: Instalar (primera vez)
```bash
npm install
```

### Paso 3: Correr en desarrollo
```bash
npm run dev
```

**✅ Listo. Abre `http://localhost:5173`**

---

## 🎯 Estructura de la Landing Page

```
HERO SECTION
├─ Headline: "Tu transformación, bajo control"
├─ Subheadline: "Entrena, nutre y mide tu progreso"
└─ CTA: App Store + Google Play

FEATURES (3 columnas)
├─ 🏋️ Entrenamientos 3D
├─ 📸 Escáner IA de Comidas
└─ 📊 Seguimiento Completo

GALERÍA
├─ Carrusel con 6 pantallas reales
├─ Navegación interactiva
└─ Thumbnails scrollables

TESTIMONIOS
├─ 4 usuarios
├─ 5-star ratings
└─ Social proof

FAQ
├─ 8 preguntas frecuentes
├─ Acordeón expandible
└─ Contact CTA

FOOTER
├─ Links
├─ Redes sociales
└─ Copyright
```

---

## 🎨 Diseño

- **Color primario**: Verde lima `#74D834`
- **Fondo**: Negro `#0A0D0B`
- **Estilo**: Dark mode (Apple Fitness+)
- **Responsive**: Mobile-first

---

## 🛠️ Comandos Disponibles

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Correr en desarrollo (con hot reload) |
| `npm run build` | Build para producción |
| `npm run preview` | Previsualizar el build |
| `npm run lint` | Verificar tipos TypeScript |

---

## 📸 Screenshots Integrados

Desde `/public/`:
1. ✅ 01. Mi Salud Pro_ Tu Resumen Diario.webp
2. ✅ 02. Mi Salud Pro_ Entrena a tu ritmo.webp
3. ✅ 04. Mi Salud Pro_ Controla Tu Progreso.webp
4. ✅ 05. Mi Salud Pro_ Tu bienestar en tus manos.webp
5. ✅ 06. Mi Salud Pro_ Corre y supera límites.webp
6. ✅ 07. Mi Salud Pro_ Logra y Gana.webp

---

## 🔗 Links a Actualizar

Busca y reemplaza en los componentes:

| Link | Archivo | Variable |
|------|---------|----------|
| App Store URL | `Hero.tsx` | `href="https://apps.apple.com/app/mi-salud-pro"` |
| Google Play | `Hero.tsx` | `href="https://play.google.com/store/apps/details?id=..."` |
| Email soporte | `FAQSection.tsx` | `href="mailto:support@misaludpro.com"` |
| Website | `Footer.tsx` | `href="https://misaludpro.com"` |

---

## ✨ Features de la Landing

✅ **Responsive** - Mobile, tablet, desktop  
✅ **Fast** - 215ms build, 75KB JS (gzipped)  
✅ **Animated** - Smooth transitions, fade effects  
✅ **Accesible** - Semantic HTML, aria labels  
✅ **TypeScript** - 0 type errors  
✅ **SEO Ready** - Meta tags, structured data  

---

## 🚀 Deploy

### Vercel (1 click)
```bash
npm i -g vercel
vercel
```

### Netlify
Conecta tu repo → auto-deploy

### Cualquier servidor
Sube la carpeta `/dist/` vía FTP/SFTP

---

## 📁 Carpetas Clave

```
landing/
├── src/components/      ← Todos los componentes React
├── public/              ← Assets (screenshots aquí)
├── dist/                ← Build producción
└── README.md            ← Documentación completa
```

---

## 🎯 Próximos Pasos

1. **Verificar links** - Actualiza App Store + Google Play
2. **Agregar analytics** - Google Analytics 4
3. **Custom domain** - Apunta tu dominio
4. **SEO Meta tags** - Edita en `index.html`
5. **Deploy** - Vercel o tu servidor

---

**¿Necesitas ayuda?** Lee `LANDING_PAGE_GUIDE.md` para documentación completa.

---

*Landing Page - Mi Salud Pro 🚀*
