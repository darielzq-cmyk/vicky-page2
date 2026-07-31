# 💜 Página para Vicky

Una dedicatoria de amor elegante, romántica y moderna hecha con Next.js 15, Framer Motion y Tailwind CSS.

---

## ✨ Secciones incluidas

| Sección | Descripción |
|---|---|
| **Hero** | Pantalla completa con partículas flotantes |
| **Timeline** | Historia animada con scroll |
| **Galería** | Fotos en grid con modal blur |
| **Chat** | Simulación de WhatsApp |
| **Carta** | Carta elegante en papel |
| **Razones** | Tarjetas animadas de admiración |
| **Contador** | Días desde que llegó a tu vida |
| **Música** | Reproductor elegante |
| **Frases** | Frases románticas rotativas |
| **Propuesta** | La gran pregunta con confeti y botón que escapa |

---

## 🚀 Instalación y ejecución local

### 1. Requisitos previos
- Node.js 18 o superior
- npm o yarn

### 2. Instalar dependencias

```bash
cd vicky-page
npm install
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## ✏️ Personalizar el contenido

**Todo el texto está centralizado en un solo archivo:**

```
src/lib/content.ts
```

Abre ese archivo y encontrarás secciones claramente comentadas para modificar:

- ✅ Tu nombre y el de ella
- ✅ La fecha de inicio del contador
- ✅ Los eventos del timeline
- ✅ Los mensajes del chat
- ✅ La carta completa
- ✅ Las razones de admiración
- ✅ Las frases románticas
- ✅ La configuración de música

---

## 🖼️ Agregar tus fotos

Coloca tus imágenes en la carpeta:

```
public/images/
```

Con los siguientes nombres (o cámbialos en `content.ts → GALLERY_IMAGES`):

```
foto-ella-1.jpg
foto-ella-2.jpg
foto-ella-3.jpg
foto-yo-1.jpg
foto-juntos-1.jpg
foto-juntos-2.jpg
```

**Formato recomendado:** JPG o WebP, orientación vertical, mínimo 800×1000px.

---

## 🎵 Agregar música

Coloca tu archivo MP3 en:

```
public/music/nuestra-cancion.mp3
```

Luego actualiza en `content.ts`:

```ts
export const MUSIC_CONFIG = {
  src: "/music/nuestra-cancion.mp3",
  title: "Nombre de la canción",
  artist: "Artista",
};
```

---

## 📅 Configurar el contador

En `content.ts`, cambia la fecha de inicio:

```ts
export const START_DATE = "2024-01-15"; // Formato: YYYY-MM-DD
```

El contador calculará automáticamente años, meses y días desde esa fecha hasta hoy.

---

## 🌐 Desplegar en Vercel

### Opción 1: Desde GitHub (recomendado)

1. Sube tu proyecto a GitHub:
```bash
git init
git add .
git commit -m "Mi página para Vicky 💜"
git remote add origin https://github.com/tu-usuario/vicky-page.git
git push -u origin main
```

2. Ve a [vercel.com](https://vercel.com)
3. Haz clic en **"New Project"**
4. Importa tu repositorio de GitHub
5. Vercel detecta Next.js automáticamente
6. Haz clic en **"Deploy"** ✅

Tu página estará lista en un enlace del tipo:
`https://vicky-page-xxxx.vercel.app`

### Opción 2: Con Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🏗️ Estructura del proyecto

```
vicky-page/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout raíz con metadata
│   │   ├── page.tsx            # Página principal
│   │   └── globals.css         # Estilos globales
│   ├── components/
│   │   ├── Navbar.tsx          # Navbar transparente
│   │   ├── Hero.tsx            # Hero fullscreen
│   │   ├── ParticleField.tsx   # Partículas animadas
│   │   ├── Timeline.tsx        # Nuestra historia
│   │   ├── Gallery.tsx         # Galería con modal
│   │   ├── Chat.tsx            # Simulación WhatsApp
│   │   ├── Letter.tsx          # Carta elegante
│   │   ├── AdmireReasons.tsx   # Razones de admiración
│   │   ├── Counter.tsx         # Contador de días
│   │   ├── MusicPlayer.tsx     # Reproductor de música
│   │   ├── Phrases.tsx         # Frases rotativas
│   │   ├── Proposal.tsx        # La gran pregunta
│   │   ├── Footer.tsx          # Pie de página
│   │   ├── ScrollToTop.tsx     # Botón volver arriba
│   │   └── SectionWrapper.tsx  # Wrapper reutilizable
│   └── lib/
│       └── content.ts          # ⭐ Todo el contenido aquí
├── public/
│   ├── images/                 # Tus fotos aquí
│   └── music/                  # Tu MP3 aquí
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── vercel.json
```

---

## 🎨 Paleta de colores

| Color | Hex | Uso |
|---|---|---|
| Morado principal | `#7c3aed` | Botones, acentos |
| Morado claro | `#a855f7` | Textos, gradientes |
| Dorado | `#f0a500` | Detalles elegantes |
| Fondo oscuro | `#0a0a0f` | Fondo principal |
| Blanco/Gris | `rgba(255,255,255,0.5)` | Textos secundarios |

---

## 💡 Tips finales

- **Fotos verticales** se ven mejor en la galería
- **Música lenta** y melódica funciona mejor (canciones de piano, acústica)
- **Timeline:** escribe con emoción, no con hechos fríos
- **Carta:** es la sección más íntima, tómate tu tiempo
- La página tiene modo oscuro automático por defecto — está pensada para verse oscura y elegante

---

Hecho con mucho cariño. 💜
