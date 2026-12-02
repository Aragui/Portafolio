# Portafolio Web Estático (Backend / Fullstack)

Sitio estático ligero, sin dependencias ni pasos de compilación, diseñado para que solo tengas que editar **un archivo** para actualizar toda tu información.

## Estructura del proyecto

- `data.js` → **Aquí editas toda tu información** (perfil, casos de estudio, proyectos públicos, experiencia y stack).
- `index.html` → Estructura HTML y etiquetas SEO/Open Graph (actualiza `<title>` y `<meta>` con tu nombre cuando lo publiques).
- `styles.css` → Estilos responsive con modo oscuro y claro.
- `app.js` → Lógica que pinta el sitio automáticamente desde `data.js`.
- `cv.pdf` → *(Opcional)* Coloca tu CV aquí con ese nombre para que funcione el botón de descarga.

---

## Cómo editar tu información

1. Abre **`data.js`**.
2. Reemplaza los textos de ejemplo dentro de `profile`, `caseStudies`, `publicProjects`, `experience` y `skills`.
3. Para agregar un elemento nuevo (otro caso de estudio, empleo o proyecto), simplemente copia uno de los bloques `{ ... },` y pega uno nuevo dentro de la lista.
4. Si aún no tienes proyectos públicos para mostrar, deja `publicProjects: []` y esa sección se ocultará sola.

---

## Cómo verlo en tu equipo

Opción 1: Abre `index.html` directamente en tu navegador.

Opción 2: Levanta un servidor local rápido desde esta carpeta:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.

---

## Cómo publicarlo gratis en 2 minutos

Sube esta carpeta a un repositorio en **GitHub** y elige cualquiera de estas opciones gratuitas:

- **GitHub Pages:** En tu repositorio ve a *Settings → Pages → Deploy from a branch* (`main` / `root`).
- **Cloudflare Pages / Netlify / Vercel:** Conecta el repositorio de GitHub y selecciona despliegue estático sin comando de build (directorio raíz `.`).

Cada vez que edites `data.js` y hagas `git push` (o lo edites directo en GitHub), tu portafolio se actualizará automáticamente.
