# Forja Digital — Plataforma Web Oficial (Open Source)

<p align="center">
  <img src="public/logo/forja-digital-original.jpeg" alt="Logotipo oficial de Forja Digital" width="220" />
</p>

Sitio web oficial y plataforma editorial de código abierto de **Forja Digital**: una microempresa e iniciativa tecnológica enfocada en desarrollo web moderno, proyectos open source, contenido educativo práctico, participación en eventos y soluciones digitales para negocios y estudiantes.

---

## Tabla de contenidos

1. [Objetivo del proyecto](#1-objetivo-del-proyecto)
2. [Tecnologías utilizadas](#2-tecnologías-utilizadas)
3. [Capturas y vista previa](#3-capturas-y-vista-previa)
4. [Estructura modular del proyecto](#4-estructura-modular-del-proyecto)
5. [Requisitos previos](#5-requisitos-previos)
6. [Instalación paso a paso (con Git y SIN saber usar Git / ZIP)](#6-instalación-paso-a-paso-con-git-y-sin-saber-usar-git--zip)
7. [Configuración y variables de entorno](#7-configuración-y-variables-de-entorno)
8. [Ejecución local y scripts disponibles](#8-ejecución-local-y-scripts-disponibles)
9. [Cómo editar contenido y usar Keystatic CMS](#9-cómo-editar-contenido-y-usar-keystatic-cms)
10. [Cómo activar el formulario de contacto](#10-cómo-activar-el-formulario-de-contacto)
11. [Guía paso a paso de despliegue en Firebase Hosting (Plan Spark gratis)](#11-guía-paso-a-paso-de-despliegue-en-firebase-hosting-plan-spark-gratis)
12. [Cómo contribuir](#12-cómo-contribuir)
13. [Licencia](#13-licencia)

---

## 1. Objetivo del proyecto

Construir una presencia digital profesional, rápida, accesible y escalable que permita:

- Publicar artículos técnicos, guías y tutoriales en español con resaltado de sintaxis.
- Documentar eventos próximos y aprendizajes obtenidos en eventos pasados.
- Mostrar nuestro portafolio de proyectos Open Source y su estado real de desarrollo.
- Presentar a los integrantes del equipo con transparencia.
- Administrar todo el contenido desde una interfaz visual (**Keystatic CMS**) sin tener que modificar componentes de código constantemente.

---

## 2. Tecnologías utilizadas

| Tecnología | Propósito |
| :--- | :--- |
| **Next.js 15 (App Router)** | Arquitectura de rutas, Server Components, SEO Metadata API, Sitemap y exportación estática. |
| **React 19 + TypeScript 5** | Componentes reutilizables con tipado estricto (`strict: true`). |
| **Tailwind CSS v4** | Sistema de diseño oscuro mobile-first basado en la identidad oficial (`#050505`, `#0B0B0B`, `#39FF14`). |
| **Keystatic CMS** | Administrador visual de contenidos conectado directamente a los archivos del repositorio (`content/`). |
| **MDX + Shiki (`rehype-pretty-code`)** | Artículos enriquecidos y bloques de código coloreados en tiempo de compilación (0 KB extra de motor en cliente). |
| **Lucide React** | Iconografía técnica consistente y accesible. |
| **Firebase Hosting (Plan Spark)** | Despliegue estático gratuito, rápido y con certificado SSL automático. |

---

## 3. Capturas y vista previa

> **Nota:** Al publicar la primera versión con contenido definitivo de Forja Digital, puedes colocar capturas reales dentro de `public/images/` y enlazarlas aquí:
>
> - `public/images/captura-inicio.webp` — Portada principal y Hero tecnológico.
> - `public/images/captura-blog.webp` — Explorador interactivo del blog y lectura MDX.
> - `public/images/captura-keystatic.webp` — Panel administrativo local en `/keystatic`.

---

## 4. Estructura modular del proyecto

```text
Forja_Digital/
├── content/                        # Archivos editables por Keystatic CMS
│   ├── posts/                      # Artículos y tutoriales del blog (.mdx)
│   ├── eventos/                    # Actividades próximas e históricas (.mdx)
│   ├── equipo/                     # Integrantes de Forja Digital (.yaml)
│   └── proyectos/                  # Catálogo de proyectos open source (.yaml)
├── public/
│   ├── logo/                       # Logotipo oficial original + variantes WebP y favicon
│   ├── blog/                       # Imágenes de portada de artículos
│   ├── eventos/                    # Fotografías de eventos
│   ├── equipo/                     # Fotografías del equipo
│   └── projects/                   # Capturas de proyectos
├── scripts/
│   ├── prepare-brand-assets.mjs    # Genera variantes .webp y favicon respetando el logo original
│   └── build-static.mjs            # Compila el sitio estático en `out/` para Firebase Hosting
├── src/
│   ├── app/
│   │   ├── (site)/                 # Sitio público (Inicio, Blog, Eventos, Equipo, Proyectos, Contacto)
│   │   ├── keystatic/              # Panel CMS aislado (activo en `npm run dev`)
│   │   ├── api/keystatic/          # API local del CMS (activa en `npm run dev`)
│   │   ├── sitemap.ts              # Generación automática de sitemap.xml
│   │   └── robots.ts               # Reglas de indexación robots.txt
│   ├── components/                 # Componentes modulares divididos por dominio y UI
│   ├── config/
│   │   └── site.ts                 # Configuración centralizada (marca, colores, redes, rutas)
│   ├── lib/
│   │   ├── content/                # Capa lectora tipada conectada a Keystatic Reader
│   │   ├── utils/                  # Fechas en español, tiempo de lectura, TOC y clases CSS
│   │   └── validation/             # Validación del formulario de contacto y anti-spam
│   └── types/
│       └── content.ts              # Interfaces TypeScript compartidas
├── keystatic.config.ts             # Esquema de las 4 colecciones del CMS
├── firebase.json                   # Configuración lista para Firebase Hosting
├── .firebaserc.example             # Ejemplo para enlazar tu ID de proyecto de Firebase
├── .env.example                    # Plantilla documentada de variables de entorno (sin secretos)
└── LICENSE                         # Licencia MIT
```

---

## 5. Requisitos previos

Solo necesitas tener instalado **Node.js (versión 20 LTS o superior)** en tu computadora:

1. Descárgalo gratis desde [https://nodejs.org/](https://nodejs.org/) (elige la opción **LTS**).
2. Para comprobar que se instaló bien, abre una terminal (PowerShell en Windows o Terminal en Mac/Linux) y escribe:
   ```bash
   node -v
   npm -v
   ```

---

## 6. Instalación paso a paso (con Git y SIN saber usar Git / ZIP)

### Opción A: Si aún NO sabes usar Git (descarga directa en ZIP)

¡No necesitas saber usar Git para probar o estudiar este proyecto en tu computadora!

1. Entra a la página del repositorio en **GitHub** desde tu navegador.
2. Haz clic en el botón verde **`<> Code`** (arriba a la derecha de la lista de archivos).
3. Selecciona **`Download ZIP`**.
4. Busca el archivo descargado en tu carpeta de Descargas, haz clic derecho sobre él y elige **«Extraer todo...»** (en Windows) o haz doble clic (en Mac).
5. Abre **Visual Studio Code** (o tu editor favorito), ve a **Archivo → Abrir carpeta...** y selecciona la carpeta extraída.
6. Abre la terminal integrada del editor (`Ctrl + ñ` o menú **Terminal → Nueva terminal**) y ejecuta:
   ```bash
   npm install
   ```
7. Cuando termine de instalar, inicia el sitio con:
   ```bash
   npm run dev
   ```
8. Abre tu navegador en [http://localhost:3000](http://localhost:3000).

### Opción B: Con Git desde la terminal

```bash
git clone https://github.com/Emi061206/Forja-Digital.git
cd Forja-Digital
npm install
npm run dev
```

---

## 7. Configuración y variables de entorno

1. Duplica el archivo `.env.example` y renombra la copia como **`.env.local`**.
2. Revisa las variables disponibles:

| Variable | ¿Obligatoria en local? | Descripción |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | No | URL final en producción (ej. `https://forja-digital.web.app`) para enlaces canónicos y `sitemap.xml`. |
| `NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND` | No | Por defecto es `local`. Úsalo así con Firebase Hosting estático. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Opcional | Clave pública gratuita para recibir mensajes del formulario de contacto en tu correo. |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Opcional | Alternativa a Web3Forms si prefieres usar Formspree. |

> **Regla de seguridad:** Nunca subas el archivo `.env.local` a GitHub. Ya está protegido dentro de `.gitignore`.

Datos globales de la marca (redes oficiales, correo, navegación y servicio secundario) se administran en un solo lugar: `src/config/site.ts`.

---

## 8. Ejecución local y scripts disponibles

```bash
# Levantar servidor de desarrollo + panel Keystatic en http://localhost:3000
npm run dev

# Verificar que no existan errores de tipos en TypeScript
npm run typecheck

# Ejecutar revisión de calidad y accesibilidad con ESLint
npm run lint

# Generar compilación estática optimizada en la carpeta `out/` para Firebase Hosting
npm run build

# Regenerar derivados .webp y favicon a partir de public/logo/forja-digital-original.jpeg
npm run brand:assets
```

---

## 9. Cómo editar contenido y usar Keystatic CMS

El proyecto incluye contenidos iniciales claramente etiquetados como **`[DEMO]`** para que puedas ver el diseño funcionando desde el primer minuto.

### Editar o borrar contenidos desde la interfaz visual (sin tocar código)

1. Ejecuta `npm run dev` en la terminal.
2. Abre en tu navegador: **[http://localhost:3000/keystatic](http://localhost:3000/keystatic)**.
3. Verás las 4 colecciones listas para usar:
   - **Publicaciones (Blog):** crea tutoriales en MDX, asigna categorías, etiquetas, portada o márcalos como **«Borrador (solo CMS)»** mientras los redactas.
   - **Eventos:** registra eventos futuros o documenta eventos pasados (el sitio los ordena y separa automáticamente por fecha).
   - **Equipo:** agrega integrantes reales, biografía, tecnologías, redes y orden de aparición.
   - **Proyectos Open Source:** añade proyectos e indica su estado (`Disponible`, `En desarrollo`, `Experimental` o `Archivado`).
4. Para eliminar los ejemplos iniciales, simplemente abre cada registro `[DEMO]` en `/keystatic` y pulsa **Delete**, o bórralos directamente dentro de la carpeta `content/`.

### Diferencia entre edición local (Firebase Plan Spark) y edición desde GitHub en la nube

- **Edición Local (configuración predeterminada actual):** Como **Firebase Hosting (Plan Spark gratuito)** aloja archivos HTML estáticos ultrarrápidos sin requerir servidor Node ni tarjeta bancaria, `/keystatic` funciona en tu computadora (`npm run dev`), guarda los archivos en `content/` y tú publicas los cambios ejecutando `npm run build` + `firebase deploy`.
- **Edición desde GitHub en producción (opcional en el futuro):** Si más adelante migras a un entorno con servidor Node activo (como **Firebase App Hosting** en plan Blaze), puedes cambiar `NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=github`, configurar una GitHub App con las variables de `.env.example` y usar `npm run build:ssr` para editar desde el navegador en producción haciendo commits directos a GitHub.

---

## 10. Cómo activar el formulario de contacto

Por transparencia, **si el formulario aún no tiene una clave configurada, jamás finge haber enviado el mensaje**: informa honestamente al visitante y le ofrece ir al Instagram oficial o al correo.

Para activarlo gratis en 2 minutos con **Web3Forms** (sin base de datos):

1. Entra a [https://web3forms.com/](https://web3forms.com/).
2. Ingresa el correo oficial (`forjadigital563@gmail.com`) para recibir tu **Access Key** gratuita en tu bandeja de entrada.
3. Crea el archivo `.env.local` en la raíz del proyecto y pega:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=tu_clave_publica_aqui
   ```
4. Reinicia `npm run dev` (o vuelve a ejecutar `npm run build` antes de subir a Firebase). ¡Listo!

---

## 11. Guía paso a paso de despliegue en Firebase Hosting (Plan Spark gratis)

El proyecto ya incluye `firebase.json` configurado para servir la carpeta `out/` con URLs limpias y encabezados de seguridad. Cuando autorices publicarlo:

1. **Crear proyecto en Firebase:**
   - Entra a [https://console.firebase.google.com/](https://console.firebase.google.com/) y crea un proyecto nuevo (puedes mantener el **Plan Spark gratuito**, sin tarjeta).
2. **Instalar Firebase CLI en tu computadora (una sola vez):**
   ```bash
   npm install -g firebase-tools
   ```
3. **Iniciar sesión con tu cuenta de Google:**
   ```bash
   firebase login
   ```
4. **Vincular el proyecto local:**
   - Copia `.firebaserc.example` como `.firebaserc` y reemplaza `"reemplazar-con-id-de-proyecto-firebase"` por el **ID real** de tu proyecto de Firebase (o ejecuta `firebase use --add` y selecciónalo de la lista).
5. **Configurar la URL de producción en `.env.local`:**
   ```env
   NEXT_PUBLIC_SITE_URL=https://tu-proyecto.web.app
   ```
6. **Compilar y desplegar:**
   ```bash
   npm run build
   firebase deploy --only hosting
   ```
   Firebase te mostrará la URL pública (`https://tu-proyecto.web.app`) activa al instante.

---

## 12. Cómo contribuir

¡Las contribuciones de estudiantes y desarrolladores son bienvenidas!

1. Haz un **Fork** de este repositorio.
2. Crea una rama descriptiva para tu mejora:
   ```bash
   git checkout -b feat/descripcion-de-mejora
   ```
3. Asegúrate de que las verificaciones pasen sin errores:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
4. Abre un **Pull Request** explicando qué problema resuelve tu cambio.

---

## 13. Licencia

Este proyecto es de código abierto y se distribuye bajo la **[Licencia MIT](./LICENSE)**.
