# Mi Salud Pro - Análisis Completo del Proyecto

## 1. Descripción General de la App

**Mi Salud Pro** es una aplicación integral de salud y bienestar diseñada para proporcionar un control completo sobre entrenamiento, nutrición, hábitos y seguimiento corporal. Es una app multiplataforma (iOS y Android) construida como una app Flutter que carga una interfaz web React compilada, lo que permite actualizar la lógica de la aplicación sin recompilar los binarios nativos.

### Repositorio de Código
- **Flutter App**: `flutter_app/` — Contenedor nativo que carga la web compilada
- **Web (React)**: `src/` — Interfaz principal, lógica de negocio, servicios
- **Backend**: Supabase Edge Functions para operaciones de IA y sincronización
- **Almacenamiento**: Datos locales con SharedPreferences (Flutter) y LocalStorage (web) + Supabase para persistencia en la nube

---

## 2. Características Principales

### A. Módulo de Entrenamiento (`RoutinesView.tsx`)
- **Rutinas pregeneradas** con ejercicios categoría por grupo muscular
- **Entrenamientos en tiempo real** con cronómetro, descanso entre series y audio de fase (cue sounds)
- **Rastreo de actividades al aire libre**: GPS para carreras, ciclismo, senderismo con mapas interactivos
- **Visor de ejercicios 3D** (`Exercise3DViewer.tsx`) que muestra animaciones de movimientos
- **Historial de sesiones** con duración, calorías quemadas, datos del GPS
- **Generador inteligente de rutinas** (preparado para IA): adaptar según objetivo, lugar, disponibilidad
- **Seguimiento de Kegel** (piso pélvico) con guía de temporizador de contracción/relajación

**Componentes relacionados:**
- `RoutinesView.tsx`: Pantalla principal de rutinas
- `Exercise3DViewer.tsx`: Animación 3D de ejercicios
- `OutdoorRunTracker.tsx`: GPS y mapas para actividades al aire libre
- `SquatTracker.tsx`: Seguimiento de sentadillas con contador

### B. Módulo de Nutrición (`NutritionView.tsx`)
- **Catálogo de alimentos** (~300 items) con macronutrientes precargados
- **Agregar comidas manualmente** por slot de día (Desayuno, Almuerzo, Cena, Snack)
- **Escáner de fotos de comidas** (`MealScannerModal.tsx`): tomar foto de un plato y estimar calorías/macros con Gemini API
- **Rastreo de macronutrientes** (proteína, carbohidratos, grasas) contra metas diarias
- **Lista de compras** con estado de completado/pendiente
- **Visualización de progreso diario** con anillos de progreso (ProgressRing)
- **Sugerencias inteligentes** de comidas basadas en objetivo de calorías

**Componentes relacionados:**
- `NutritionView.tsx`: Pantalla principal de nutrición
- `MealScannerModal.tsx`: Modal para escanear fotos de comidas
- `ProgressRing.tsx`: Anillo visual de progreso de macros

### C. Módulo de Estadísticas y Análisis (`StatsView.tsx`)
- **Gráficos históricos** de peso, cintura, actividad (Recharts)
- **Medidas corporales** (peso, cintura, pecho, brazos) con historial
- **Fotos de progreso** con comparativa antes/después y anotaciones
- **Diagnóstico AI de mesetas** (IA): analizar 14-30 días de datos y sugerir ajustes concretos
- **Resumen de actividad** (calorías quemadas, pasos, distancia)
- **Notas diarias** (journal) para tracking subjetivo
- **Exporte a PDF** del plan de salud

**Componentes relacionados:**
- `StatsView.tsx`: Pantalla principal de estadísticas
- `ActivitySummaryCards.tsx`: Tarjetas de resumen de actividad
- `PdfExportModal.tsx`: Modal de exportación a PDF

### D. Módulo de Hábitos Diarios (`HealthHabitsView.tsx`)
- **Agua**: Vaso de agua por vaso (meta diaria configurable)
- **Sueño**: Registrar horas dormidas y hora de acostarse
- **Ejercicio**: Log de sesiones de entrenamiento
- **Alarmas nativas**: Integración con la app Clock nativa (iOS) para recordatorios de hábitos
- **Racha de hábitos** (Streaks): contador de días consecutivos cumplidos
- **Recordatorios personalizables** por horario

**Componentes relacionados:**
- `HealthHabitsView.tsx`: Pantalla principal de hábitos
- `StreakBadge.tsx`: Insignia de racha visual

### E. Dashboard Principal (`HomeDashboard.tsx`)
- **Tarjetas de resumen**: Agua, sueño, calorías, macros, entrenamientos de hoy
- **Progreso de objetivo de hoy** (porcentaje)
- **Sugerencias rápidas**: si falta proteína, si no ha dormido bien, recordatorios de ejercicio
- **Acceso rápido a otras secciones** con navegación de tabuladores inferiores
- **Estado de sincronización** con Supabase

### F. Perfil de Usuario (`ProfileView.tsx`)
- **Información personal**: edad, sexo, objetivo, peso objetivo, altura
- **Configuración de objetivos**: macros, calorías, nivel de actividad
- **Autenticación**: crear cuenta, cambiar contraseña, cerrar sesión
- **Ubicación de entrenamientos**: Casa/Gym (seleccionable)
- **Tema oscuro/claro** (actualmente dark por defecto)
- **Documento legal**: Política de privacidad
- **Exportar datos** o eliminar cuenta

---

## 3. Arquitectura Técnica

### Stack de la App Web (React)
- **Framework**: React 19 + TypeScript
- **Build tool**: Vite + Rolldown (compilador Rust)
- **Styling**: Tailwind CSS v4
- **Gráficos**: Recharts (barras, líneas), Three.js (3D), Leaflet (mapas)
- **Iconos**: Lucide React
- **Componentes 3D**: MediaPipe Tasks (visión por IA)
- **PDF**: jsPDF + html2canvas
- **Autenticación**: Supabase Auth
- **Backend**: Supabase + Gemini API (a través de Edge Functions)

### Stack de la App Flutter (Nativa)
- **SDK**: Flutter 3.3+
- **Lenguaje**: Dart
- **WebView**: webview_flutter con WKWebView (iOS)
- **Plugins de acceso nativo**:
  - `geolocator` (GPS)
  - `image_picker` (cámara/galería)
  - `connectivity_plus` (detectar internet)
  - `shared_preferences` (almacenamiento local)
  - `webview_flutter` (contenedor web)

### Integración Flutter-Web
- Flutter sirve archivos compilados React desde assets (`assets/dist/`)
- Local HTTP server en puerto 48123-48125 (fallback automático si ocupado)
- Canales nativos de comunicación (`FlutterChannel`):
  - iOS: control de alarmas nativas, permisos
  - Android: acceso a GPS, cámara
- Safe Area injection: inyecta CSS para notch/status bar

### Backend y Persistencia
- **Base de datos**: Supabase PostgreSQL
- **Storage**: Local (browser localStorage + IndexedDB)
- **Sincronización**: Manual trigger (`manualSync()`) y automática
- **Supabase Edge Functions**:
  - `ai-health`: procesamiento con Gemini API (escáner de comidas, diagnóstico de progreso)
- **API de Google Maps**: para visualización de rutas GPS
- **MediaPipe**: para análisis de visión (detectar gestos de ejercicio)

---

## 4. Públicos Objetivo

### Usuarios Primarios
1. **Personas en transformación de peso**: Pérdida de grasa, ganancia de músculo
2. **Fitness enthusiasts**: Atletas amateurs que rastrean entrenamientos
3. **Personas con objetivos de salud**: Mejorar hábitos (agua, sueño), seguimiento corporal
4. **Usuarios activos**: Corredores, ciclistas, caminantes urbanos

### Características por Público
- **Mujeres con objetivo de salud pélvica**: Rastreo de Kegel integrado
- **Usuarios sin acceso a gym**: Entrenamientos en casa personalizables
- **Personas ocupadas**: Dashboard compacto, recordatorios, automación de sugerencias

---

## 5. Pantallas Clave de la App Móvil

### 5.1 Pantalla de Inicio (Home Dashboard)
- **Componentes**: Tarjetas apilables de agua, sueño, calorías hoy, racha
- **Acciones primarias**: "Empezar entrenamiento", "Registrar comida", "Agregar medida"
- **CTA destacado**: Acceso rápido a Rutinas (ícono dumbbell)
- **Diseño**: 5 pestañas inferiores (Inicio, Rutinas, Nutrición, Estadísticas, Perfil)

### 5.2 Pantalla de Rutinas
- **Tabs internos**: "Mis rutinas" (filtradas) vs "Explorar" (catálogo completo)
- **Card por rutina**: Nombre, grupo muscular, duración estimada, dificultad, número de ejercicios
- **Acciones**:
  - Tocar card → expandir ejercicios + botón "Comenzar" 
  - Visualizar 3D de cada ejercicio
  - Comenzar sesión → cronómetro, audio de descanso, marcar completado
- **Historial**: Desplazarse derecha para ver últimas sesiones

### 5.3 Pantalla de Nutrición
- **Tabs**: Desayuno, Almuerzo, Cena, Snack (swipeable)
- **Comidas agregadas**: Card con calorías, macros, botón para eliminar
- **Botón flotante**: Agregar comida
  - Modal con tabs: Catálogo (búsqueda) | Manual | **Escáner de foto** ← AI
- **Resumen de hoy**: Anillos de progreso macronutrientes vs metas
- **Lista de compras**: Collapsible section con items y checkbox

### 5.4 Pantalla de Estadísticas
- **Tabs internos**: "Medidas", "Fotos", "Sesiones", "Notas"
- **Gráfico de peso**: Histórico 7d/14d/30d (barras o línea)
- **Fotos de progreso**: Galería antes/después con anotaciones
- **Medidas corporales**: Tabla con historial editable
- **Diagnóstico AI**: Tarjeta resumen de progreso con recomendación (si está disponible)
- **Exporte PDF**: Botón para generar plan de salud

### 5.5 Pantalla de Perfil
- **Avatar + nombre**
- **Resumen rápido**: edad, peso actual/objetivo, calorías meta, macros
- **Secciones**:
  - Configuración de objetivos (editable)
  - Hábitos (Agua, Sueño, Ejercicio) con valores meta
  - Alarmas nativas (iOS/Android)
  - Tema (Claro/Oscuro)
  - Autenticación (Cambiar contraseña, Cerrar sesión)
  - Documentos legales
  - Datos (Exportar/Eliminar)

### 5.6 Pantalla de Entrenamientos al Aire Libre
- **Mapa interactivo** mostrando ruta GPS en tiempo real
- **Métricas en tiempo real**:
  - Distancia (KM o MI seleccionable)
  - Tiempo transcurrido
  - Ritmo actual (min/km o min/mi)
  - Elevación ganada
  - Calorías estimadas
- **Controles**: Play, Pausa, Detener
- **Audio**: Cues por kilómetro o cambio de ritmo

### 5.7 Pantalla de Seguimiento de Kegel
- **Temporizador visual** con animación de contracción/relajación
- **Contador de ciclos** (meta: 10 ciclos)
- **Duración**: 5 seg contracción + 5 seg relajación = 1 ciclo
- **Audio guía**: Play/pausa

### 5.8 Pantalla de Seguimiento de Sentadillas
- **Visor de cámara** mostrando postura en tiempo real
- **Contador de reps** (detecta movimiento vertical de caderas)
- **Formulario al finalizar**: Pesos, sets, notas

---

## 6. Funcionalidades Destacadas de la Web

### 6.1 Integración de IA (Gemini API)
**Archivo**: `src/services/aiClient.ts`

#### Escáner de Comidas
```
- Usuario sube foto de plato
- Enviada como base64 comprimido a Supabase Edge Function
- Gemini analiza: nombre de alimento, porción, calorías, proteína, carbos, grasa
- Respuesta JSON estructurada importada a todayMeals
```

#### Diagnóstico de Progreso
```
- Input: último peso, waist, calorías promedio, entrenamientos, sueño, agua
- Gemini analiza tendencia de 14-30 días
- Output: "On track" | "Plateau" | "Attention"
- Sugerencia accionable: cambiar macros, aumentar entrenamientos, dormir más
```

### 6.2 Mapas Interactivos (Google Maps + Leaflet)
- **Rutas de carreras**: Polilínea de puntos GPS con altimetría
- **Zoom automático** a bounding box de ruta
- **Pop-ups con datos**: distancia, elevación, ritmo promedio

### 6.3 Gráficos Avanzados (Recharts)
- **Histogramas de peso**: Últimos 7/14/30 días con tendencia
- **Rastreador de calorías**: Consumo vs meta diaria
- **Resumen semanal de actividad**: Entrenamientos por día

### 6.4 Exportación a PDF (jsPDF + html2canvas)
- Genera documento con foto de usuario, objetivo, medidas, sesiones últimas
- Descargable o compartible

### 6.5 Autenticación Supabase
- Crear cuenta con email + contraseña
- Cambiar contraseña
- Cerrar sesión
- Magic link (opcional)

---

## 7. Tecnologías Usadas - Resumen

| Capa | Tecnología |
|------|-----------|
| **Frontend Web** | React 19, TypeScript, Vite, Tailwind CSS |
| **Frontend Móvil** | Flutter (Dart), WebView |
| **Backend** | Supabase (PostgreSQL), Edge Functions |
| **IA** | Google Gemini API (Visión + JSON) |
| **Mapas** | Google Maps API, Leaflet.js |
| **Gráficos** | Recharts, Three.js (3D) |
| **Almacenamiento** | LocalStorage (web), SharedPreferences (Flutter), Supabase DB |
| **Compilación Web** | Vite + Rolldown (Rust bundler) |
| **Comunicación Flutter-Web** | MethodChannel + JavaScriptChannel |

---

## 8. Recomendaciones para Landing Page (Estilo Apple/Nike Fitness)

### 8.1 Propuesta de Estructura

#### Hero Section
- **Fondo**: Video loop de atleta en movimiento (entrenamiento, correr)
- **Headline**: "Tu transformación, bajo control"
- **Subheadline**: "Entrena, nutre y mide tu progreso en una sola app"
- **CTA primario**: "Descargar en App Store / Google Play"
- **CTA secundario**: "Explorar en web"

#### Section 2: Características Principales (3 columnas tipo Apple)
1. **Entrenamientos Inteligentes**
   - Imagen: Visor 3D de ejercicio
   - Texto: "Rutinas personalizadas con guías en 3D. GPS para al aire libre."

2. **Nutrición Científica**
   - Imagen: Escáner de comida con IA
   - Texto: "Fotografía tu comida. Nuestra IA calcula macros al instante."

3. **Seguimiento Completo**
   - Imagen: Gráficos de progreso
   - Texto: "Peso, medidas, fotos. Diagnóstico AI de tu progreso."

#### Section 3: Galería de Screenshots
- 6-8 capturas de pantalla (tipo carrusel horizontal)
  - 01_Inicio.png
  - 02_Rutinas (visor 3D)
  - 03_Nutrición (escáner)
  - 04_Estadísticas (gráficos)
  - 05_Hábitos
  - 06_Entrenamientos al aire libre (mapa)
  
#### Section 4: Testimonios / Social Proof
- 3 testimonios de usuarios (opcional)
- Badges: "Mejor app de fitness 2024", descargas, ratings

#### Section 5: FAQ / Preguntas Frecuentes
- ¿Cómo funciona el escáner de comidas?
- ¿Necesito un gym?
- ¿Funciona sin internet?
- ¿Qué datos almacena?

#### Footer
- Links: Descargar, Web, Blog
- Legal: Política de privacidad, Términos
- Social: Instagram, Twitter, YouTube

### 8.2 Diseño Visual (Referencia Apple Fitness+)
- **Colores**:
  - Fondo: Negro profundo (`#0A0D0B`) ← mismo de la app
  - Acento primario: Verde lima (`#74D834`) ← mismo de la app
  - Acento secundario: Blanco/Gris claro para contraste
  
- **Tipografía**:
  - Headings: Plus Jakarta Sans (bold, 700-800)
  - Body: DM Sans
  - Monospace: JetBrains Mono (para datos numéricos)

- **Componentes visuales**:
  - Anillos de progreso (ProgressRing visual)
  - Iconos Lucide React consistentes con app
  - Gradientes sutil: Negro → Verde lima
  - Video de fondo con overlay oscuro

### 8.3 Wireframe Simple Propuesto

```
┌─────────────────────────────────────────┐
│          HEADER / NAVBAR                │
│  Logo | Inicio | Descargar | Web       │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│            HERO SECTION                 │
│   Video BG + Overlay Oscuro              │
│                                         │
│  "Tu transformación, bajo control"      │
│  "Entrena, nutre y mide tu progreso"   │
│                                         │
│  [Descargar App Store] [Explorar Web]   │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│      FEATURES (3 Columnas)              │
│ ┌──────┐ ┌──────┐ ┌──────┐             │
│ │  🏋️  │ │  📸  │ │  📊  │             │
│ │Feature│ │Feature│ │Feature│            │
│ └──────┘ └──────┘ └──────┘             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│      SCREENSHOT CAROUSEL                │
│  [←]  [Screenshot]  [→]                 │
│  "Entrenamientos en Rutinas"            │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│      TESTIMONIOS / STATS                │
│  "10K+ usuarios | 4.9★ | 500K descargas"│
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          FAQ                            │
│  Pregunta 1 [+] | Respuesta             │
│  Pregunta 2 [+] | ...                   │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          FOOTER                         │
│  Legal | Social | Contact               │
└─────────────────────────────────────────┘
```

### 8.4 Diferenciadores vs Competencia (Apple/Nike Fitness)
- ✅ **Escáner de comidas con IA** (Gemini) — único en su categoría
- ✅ **Diagnóstico automático de mesetas** con recomendaciones accionables
- ✅ **Sin suscripción premium forzada** — modelo freemium flexible
- ✅ **Entrenamientos 3D** (MediaPipe) — visualización superior
- ✅ **Rastreo de piso pélvico (Kegel)** — salud integral
- ✅ **Entrenamientos al aire libre con GPS** — integrado, no addon
- ✅ **Datos locales + opcional cloud** — privacidad respetada

---

## 9. Problemas Conocidos / Mejoras Futuras (desde PARA_MANANA.md)

### Implementaciones Planeadas
1. ✅ **Escáner de comidas** (MealScannerModal.tsx ya existe)
2. ✅ **Diagnóstico de progreso** (analyzeProgressDiagnosis en aiClient.ts)
3. ⏳ **Generador automático de rutinas** — adaptar según objetivo/lugar
4. ⏳ **Briefing matutino** — tarjeta resumen de foco del día
5. ⏳ **Coach de voz en tiempo real** — cues por kilómetro

### Checklist de Implementación
- [ ] Definir `GEMINI_API_KEY` en Supabase Secrets
- [ ] Desplegar Edge Function `ai-health` en Supabase
- [ ] Implementar `src/services/aiClient.ts` completamente
- [ ] Integrar escáner de comidas + diagnóstico
- [ ] Probar en iPhone real
- [ ] Compilar nuevo `.ipa` para App Store

---

## 10. Resumen Ejecutivo

**Mi Salud Pro** es una app de fitness integral que combina:
- Entrenamientos con guías 3D
- Nutrición inteligente (escáner IA de comidas)
- Seguimiento corporal con gráficos
- Hábitos diarios (agua, sueño, ejercicio)
- Rastreo de salud pélvica
- Entrenamientos al aire libre con GPS

**Público objetivo**: Personas en transformación de peso y fitness enthusiasts que quieren una solución todo-en-uno con IA incorporada.

**Diferenciador clave**: Escáner de comidas + diagnóstico de progreso automático con Gemini API.

**Para Landing Page**: Usar diseño similar a Apple Fitness+ con énfasis en las características de IA y la galería de screenshots. Colores: Negro + Verde lima. Tipografía: Plus Jakarta Sans + DM Sans. Hero video + 3 features destacadas + carousel de screenshots.

