# 🎮 PORTFOLIO - Retro Vintage

## 🎨 Descripción del Diseño

Un portfolio nostálgico con estética años 90. Perfecto para un equipo que **quiere sobresalir con algo único y divertido**.

**Colores Principales:**
- 🟡 Amarillo: #FFFF00
- 🔵 Cyan: #00FFFF
- 🔴 Magenta: #FF00FF
- 🟠 Naranja: #FF8800
- 🖤 Negro: #000000

**Características Visuales:**
- Fuentes retro y estilo caricatura (Bangers)
- Bordes gruesos y cuadrados
- Fondos con patrones geométricos
- Efecto de "paper" o papel
- Sombreados digitales (drop shadows)
- Decoraciones con asteriscos y símbolos

---

## 🚀 Cómo Levantarlo

### Paso 1: Agrega las imágenes
```
images/team/
├── person1.jpg
└── person2.jpg

images/projects/
├── project1.jpg
├── project2.jpg
└── (más imágenes)
```

### Paso 2: Edita `data/data.json`
Reemplaza:
- Títulos de proyectos
- Descripciones
- Fechas
- Participantes (Persona 1, Persona 2, Ambos)

### Paso 3: Personaliza `index.html`
Busca y cambia:
- Nombres de personas
- Información de contacto
- URLs de redes sociales

### Paso 4: Sirve
```bash
# VSCode: Click derecho en index.html → Open with Live Server
# Python: python -m http.server 8000
# Node: http-server
```

---

## 📊 Estructura de Datos

### Proyecto:
```json
{
  "id": 1,
  "title": "Mi Proyecto Genial",
  "description": "Descripción aquí...",
  "category": "Proyecto",
  "participants": "Ambos",
  "date": "15/03/2024",
  "image": "images/projects/project1.jpg"
}
```

### Habilidad:
```json
{
  "name": "Python",
  "description": "Programación",
  "level": 5
}
```

---

## 🎨 Paleta de Colores Retro

Edita `css/styles.css` en `:root`:

```css
:root {
    --retro-yellow: #FFFF00;    /* Amarillo brillante */
    --retro-cyan: #00FFFF;      /* Cyan vívido */
    --retro-magenta: #FF00FF;   /* Magenta intenso */
    --retro-black: #000000;     /* Negro puro */
    --retro-orange: #FF8800;    /* Naranja nostálgico */
}
```

### Otras Paletas Retro:

**Commodore 64:**
```css
--retro-yellow: #FFE635;
--retro-cyan: #6C5EB7;
--retro-magenta: #DC0F85;
--retro-black: #1E3C56;
```

**MSX Vintage:**
```css
--retro-yellow: #FFFF00;
--retro-cyan: #00CCCC;
--retro-magenta: #FF00FF;
--retro-black: #000000;
```

---

## 🎬 Animaciones Retro

### Efecto Bounce
El título rebota continuamente:
```css
animation: bounce 2s infinite;
```

### Efecto Float
Las decoraciones suben y bajan:
```css
animation: float 4s infinite;
```

### Cambiar velocidad
En `css/styles.css`:
```css
animation: bounce 2s infinite;  /* Cambia el 2s */
```
- `1s` = muy rápido
- `2s` = normal
- `4s` = lento

---

## 🎯 Secciones Principales

### 1. NAVEGACIÓN
Barra colorida con botones retro en los links

### 2. HERO
- Patrón de fondo diagonal amarillo/cyan
- Título con efecto bounce y skew
- Decoraciones flotantes (emojis de estrella)
- Dos botones principales

### 3. EQUIPO
- Tarjetas con número de serie (001, 002)
- Fotos con marco de borde grueso
- Tags de tecnologías
- Botones de redes sociales

### 4. PROYECTOS
- Filtros con estilo retro de botones
- Grid de proyectos con borde superior colorido
- Modal con estilo "antiguo"

### 5. HABILIDADES
- Tarjetas blancas con bordes gruesos
- Sistema de estrellas
- Efectos hover que cambian fondo

### 6. CONTACTO
- Tarjetas con encabezado colorido
- Información en formato "vintage"
- Botones pequeños de redes

---

## 🌐 Tipografía Retro

El proyecto usa dos fuentes especiales:
- **Bangers**: Para títulos (caricatura)
- **Courier Prime**: Para texto (monospace retro)

Para cambiar fuentes, edita en `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Bangers&display=swap" rel="stylesheet">
```

---

## 🔧 Personalizaciones Rápidas

### Cambiar colores de navegación
En `css/styles.css`, busca `.navbar`:
```css
background: linear-gradient(90deg, var(--retro-cyan) 0%, var(--retro-magenta) 100%);
```

Prueba diferentes combinaciones.

### Agregar más decoraciones
En `index.html`, sección `.retro-decoration`:
```html
<div class="decoration-item">🕹️</div>
```

Usa emojis retro:
- 🎮 Joystick
- 📼 Casete
- 💿 Disco
- 📻 Radio
- ⚡ Rayo

### Cambiar patrón de fondo hero
En `css/styles.css`:
```css
background: linear-gradient(45deg, var(--retro-yellow) 25%, ...
```

Prueba:
- `45deg` para diagonal
- `90deg` para horizontal
- `0deg` para vertical

---

## 📱 Responsividad

Adaptado para:
- 📱 Mobile (< 768px)
- 📱 Tablet (768px - 1024px)
- 🖥️ Desktop (1024px+)

Los botones y tarjetas se apilan automáticamente.

---

## 🌐 Desplegar Online

### GitHub Pages
1. Crea un repo nuevo
2. Sube los archivos
3. Settings → Pages → Selecciona rama main
4. Tu portfolio estará en: `https://usuario.github.io/nombre`

### Netlify
Arrastra la carpeta a [netlify.com](https://netlify.com)

### Servidor Web
Sube vía FTP a tu hosting

---

## 🎮 Efectos Especiales Retro

### Cambiar efecto drop shadow
En `css/styles.css`:
```css
box-shadow: 6px 6px 0px var(--retro-black);
```

Valores comunes:
- `2px 2px` = sombra pequeña (90s temprano)
- `4px 4px` = sombra mediana
- `8px 8px` = sombra grande (80s)

### Agregar más skew (inclinación)
En `.title-retro`:
```css
transform: skewX(-15deg) rotate(-2deg);
```

Juega con los valores para más/menos inclinación.

### Cambiar patrón de bordes
Reemplaza `border: 3px solid` por:
- `border: 4px dashed` (punteado)
- `border: 2px double` (doble línea)
- `border: 5px groove` (hundido)

---

## 🐛 Solución de Problemas

**Las fuentes se ven raras**
- Verifica que el link a Google Fonts esté en `index.html`
- Recarga la página (Ctrl+F5)

**Colores no coinciden con el reference**
- Abre DevTools (F12) → Elements
- Inspecciona un elemento
- Verifica qué color está aplicado

**El patrón de fondo no se ve**
- Verifica `:root` en `css/styles.css`
- Asegúrate que `--retro-yellow` y otros colores estén definidos

**Mobile se ve roto**
- Verifica viewport meta tag:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ```

---

## 📚 Archivos Clave

| Archivo | Función |
|---------|---------|
| `index.html` | Estructura |
| `css/styles.css` | **Estilos y colores** |
| `js/data-loader.js` | Carga datos |
| `js/filters.js` | Filtrado |
| `js/modal.js` | Modal |
| `data/data.json` | **Tus datos** |

---

## ✨ Consejos para Mantener la Vibe Retro

1. **Usa bordes gruesos** - No bordes delgados
2. **Sombreados obviamente visibles** - No sutiles
3. **Colores puros** - Amarillo vívido, no pastel
4. **Tipografía distinctive** - La fuente Bangers es clave
5. **Espaciado generoso** - Los 90s no eran minimalistas
6. **Decoraciones absurdas** - Emojis, formas, símbolos

---

## 🎯 Ejemplos de Personalizaciones

### Hacer más "80s"
- Cambia amarillo por color neón más fuerte
- Aumenta los ángulos skew
- Usa más decoraciones

### Hacer más "2000s"
- Agrega gradientes metalizados
- Cambia fuentes a Impact
- Usa botones más grandes

### Retro Minimalista
- Usa solo 2-3 colores
- Simplifica decoraciones
- Reduce bordes y sombras

---

## ✅ Checklist Antes de Publicar

- [ ] Nombres de personas actualizados
- [ ] Fotos en las carpetas correctas
- [ ] `data.json` válido y completo
- [ ] Imágenes de proyectos colocadas
- [ ] Emails y teléfonos correctos
- [ ] URLs de redes sociales funcionan
- [ ] Probado en mobile (responsive)
- [ ] Colores se ven bien
- [ ] Fuentes cargan correctamente
- [ ] Sin errores en consola (F12)
- [ ] Publicado online

---

## 💡 Ideas Creativas

1. **Animaciones de carga** - Agrega GIFs retro cargando
2. **Sonidos** - Agrega un audio de los 90s al cargar
3. **Más secciones** - Testimonios, logros, etc.
4. **Galería de fotos** - Más detalles con lightbox
5. **Contador de visitas** - Estilo "hit counter" retro

---

**¡Tu portfolio retro 90s está listo para brillar con estilo vintage! 🎮✨**

```
░▒▓ WELCOME TO THE FUTURE OF THE PAST ▓▒░
      PORTFOLIO '90s INITIALIZED
   ▀▄▀▄▀▄▀ ALL SYSTEMS GO ▀▄▀▄▀▄▀
```
"# Porfolio-Mateo" 
"# Porfolio-Mateo" 
