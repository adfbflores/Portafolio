# Portafolio — Alejandro Flores Barros

Portafolio personal (sitio estático) para presentar perfil, skills, proyectos y contacto.

## Ejecutar en local

Solo abre `index.html` en tu navegador.

> Recomendado (con servidor local) para evitar problemas de rutas:
```bash
# con Python
python -m http.server 5500
# luego abre http://localhost:5500
```

## Deploy en GitHub Pages (rápido)

1. En GitHub, ve a **Settings → Pages**.
2. En **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
3. Guarda. GitHub publicará el sitio y te dará la URL.

## Editar proyectos

Los proyectos están en la sección **Proyectos** (`index.html`).  
Puedes editar títulos, descripciones, stack y links directamente.

## Contacto (opcional)

El formulario funciona con **mailto** por defecto.

Si quieres enviarlo por API:
1. Entra a `api/` e instala dependencias:
```bash
cd api
npm i
npm run dev
```
2. Edita `js/main.js` y configura:
```js
const CONTACT_API_URL = "http://localhost:8787/api/contact";
```

### Variables de entorno API
- SMTP_HOST
- SMTP_PORT (ej. 587)
- SMTP_USER
- SMTP_PASS
- TO_EMAIL (opcional; por defecto `adfbflores@outlook.com`)
