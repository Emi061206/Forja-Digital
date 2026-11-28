import { collection, config, fields } from "@keystatic/core";
import { BLOG_CATEGORIES, PROJECT_STATUSES } from "./src/config/site";

/**
 * Configuración oficial de Keystatic CMS para Forja Digital.
 *
 * - Modo Local (por defecto para Firebase Hosting Plan Spark):
 *   Lee y guarda directamente en la carpeta `content/` y `public/` durante `npm run dev`.
 * - Modo GitHub (opcional si en el futuro se despliega en servidor Node como Firebase App Hosting):
 *   Se activa definiendo `NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=github` y `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO`.
 */
const isGithubStorage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND === "github" &&
  Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO);

const storage = isGithubStorage
  ? ({
      kind: "github",
      repo: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}`,
    } as const)
  : ({
      kind: "local",
    } as const);

export default config({
  storage,
  ui: {
    brand: {
      name: "Forja Digital · CMS",
    },
    navigation: {
      Editorial: ["posts", "eventos"],
      Organización: ["proyectos", "equipo"],
    },
  },
  collections: {
    // 1. PUBLICACIONES DEL BLOG (MDX)
    posts: collection({
      label: "Publicaciones (Blog)",
      slugField: "title",
      path: "content/posts/*",
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["title", "date", "status"],
      schema: {
        title: fields.slug({
          name: {
            label: "Título",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug (URL limpia)",
            description: "Ejemplo: introduccion-typescript-react",
          },
        }),
        status: fields.select({
          label: "Estado de publicación",
          description:
            "Los borradores solo son visibles aquí en el CMS y nunca aparecen en el sitio público.",
          options: [
            { label: "Publicado", value: "published" },
            { label: "Borrador (solo CMS)", value: "draft" },
          ],
          defaultValue: "published",
        }),
        date: fields.date({
          label: "Fecha de publicación",
          validation: { isRequired: true },
        }),
        updatedAt: fields.date({
          label: "Fecha de actualización (opcional)",
        }),
        summary: fields.text({
          label: "Resumen",
          description: "Breve descripción para tarjetas del blog y vista previa.",
          multiline: true,
          validation: { isRequired: true },
        }),
        author: fields.text({
          label: "Autor",
          defaultValue: "Equipo Forja Digital",
          validation: { isRequired: true },
        }),
        coverImage: fields.image({
          label: "Imagen de portada",
          directory: "public/blog",
          publicPath: "/blog/",
        }),
        categories: fields.multiselect({
          label: "Categorías",
          options: BLOG_CATEGORIES.map((category) => ({
            label: category,
            value: category,
          })),
          defaultValue: ["Tecnología"],
        }),
        tags: fields.array(fields.text({ label: "Etiqueta" }), {
          label: "Etiquetas",
          itemLabel: (props) => props.value || "Nueva etiqueta",
        }),
        seoTitle: fields.text({
          label: "SEO Title (opcional)",
          description: "Si se deja vacío, se usa el título del artículo.",
        }),
        seoDescription: fields.text({
          label: "SEO Description (opcional)",
          description: "Si se deja vacío, se usa el resumen del artículo.",
          multiline: true,
        }),
        isDemo: fields.checkbox({
          label: "Marcar como contenido de demostración",
          defaultValue: false,
        }),
        content: fields.mdx({
          label: "Contenido del artículo (MDX)",
          extension: "mdx",
        }),
      },
    }),

    // 2. EVENTOS TECNOLÓGICOS (MDX)
    eventos: collection({
      label: "Eventos",
      slugField: "name",
      path: "content/eventos/*",
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["name", "date", "eventType", "status"],
      schema: {
        name: fields.slug({
          name: {
            label: "Nombre del evento",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug (URL limpia)",
          },
        }),
        date: fields.date({
          label: "Fecha del evento",
          description:
            "El sitio clasifica automáticamente en Próximos o Pasados comparando esta fecha con el día actual.",
          validation: { isRequired: true },
        }),
        location: fields.text({
          label: "Lugar / Ubicación",
          validation: { isRequired: true },
        }),
        eventType: fields.select({
          label: "Tipo de evento",
          options: [
            { label: "Taller práctico", value: "Taller práctico" },
            { label: "Comunidad / Meetup", value: "Comunidad / Meetup" },
            { label: "Hackathon", value: "Hackathon" },
            { label: "Conferencia / Charla", value: "Conferencia / Charla" },
            { label: "Feria / Encuentro estudiantil", value: "Feria / Encuentro estudiantil" },
          ],
          defaultValue: "Taller práctico",
        }),
        status: fields.select({
          label: "Estado administrativo",
          options: [
            { label: "Programado", value: "Programado" },
            { label: "En preparación", value: "En preparación" },
            { label: "Documentado", value: "Documentado" },
          ],
          defaultValue: "Programado",
        }),
        summary: fields.text({
          label: "Resumen corto",
          multiline: true,
          validation: { isRequired: true },
        }),
        image: fields.image({
          label: "Imagen principal",
          directory: "public/eventos",
          publicPath: "/eventos/",
        }),
        learnings: fields.array(fields.text({ label: "Aprendizaje clave" }), {
          label: "Qué aprendimos / Objetivos de aprendizaje",
          itemLabel: (props) => props.value || "Aprendizaje",
        }),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: "Fotografía",
              directory: "public/eventos",
              publicPath: "/eventos/",
            }),
            alt: fields.text({
              label: "Descripción accesible (alt text)",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Galería de fotografías",
            itemLabel: (props) => props.fields.alt.value || "Fotografía",
          }
        ),
        externalLinks: fields.array(
          fields.object({
            label: fields.text({
              label: "Texto del enlace",
              validation: { isRequired: true },
            }),
            url: fields.url({
              label: "URL externa",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Enlaces externos",
            itemLabel: (props) => props.fields.label.value || "Enlace",
          }
        ),
        relatedProjects: fields.array(
          fields.relationship({
            label: "Proyecto relacionado",
            collection: "proyectos",
          }),
          {
            label: "Proyectos relacionados",
            itemLabel: (props) => props.value || "Proyecto",
          }
        ),
        participants: fields.array(fields.text({ label: "Participante o rol" }), {
          label: "Participantes",
          itemLabel: (props) => props.value || "Participante",
        }),
        isDemo: fields.checkbox({
          label: "Marcar como contenido de demostración",
          defaultValue: false,
        }),
        content: fields.mdx({
          label: "Descripción completa y experiencia (MDX)",
          extension: "mdx",
        }),
      },
    }),

    // 3. EQUIPO DE FORJA DIGITAL (YAML)
    equipo: collection({
      label: "Equipo",
      slugField: "name",
      path: "content/equipo/*",
      format: { data: "yaml" },
      columns: ["name", "role", "order"],
      schema: {
        name: fields.slug({
          name: {
            label: "Nombre",
            validation: { isRequired: true },
          },
          slug: {
            label: "Identificador (slug)",
          },
        }),
        role: fields.text({
          label: "Rol en Forja Digital",
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: "Orden de presentación",
          defaultValue: 1,
          validation: { isRequired: true },
        }),
        photo: fields.image({
          label: "Fotografía o avatar",
          directory: "public/equipo",
          publicPath: "/equipo/",
        }),
        bio: fields.text({
          label: "Biografía corta",
          multiline: true,
          validation: { isRequired: true },
        }),
        specialties: fields.array(fields.text({ label: "Especialidad" }), {
          label: "Especialidades",
          itemLabel: (props) => props.value || "Especialidad",
        }),
        technologies: fields.array(fields.text({ label: "Tecnología" }), {
          label: "Tecnologías",
          itemLabel: (props) => props.value || "Tecnología",
        }),
        github: fields.url({
          label: "GitHub (opcional)",
        }),
        instagram: fields.url({
          label: "Instagram (opcional)",
        }),
        tiktok: fields.url({
          label: "TikTok (opcional)",
        }),
        additionalLinks: fields.array(
          fields.object({
            label: fields.text({
              label: "Nombre del enlace",
              validation: { isRequired: true },
            }),
            url: fields.url({
              label: "URL",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Enlaces adicionales opcionales",
            itemLabel: (props) => props.fields.label.value || "Enlace adicional",
          }
        ),
        isDemo: fields.checkbox({
          label: "Marcar como perfil de demostración",
          defaultValue: false,
        }),
      },
    }),

    // 4. PROYECTOS OPEN SOURCE (YAML)
    proyectos: collection({
      label: "Proyectos Open Source",
      slugField: "name",
      path: "content/proyectos/*",
      format: { data: "yaml" },
      columns: ["name", "status", "createdAt"],
      schema: {
        name: fields.slug({
          name: {
            label: "Nombre del proyecto",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug del proyecto",
          },
        }),
        description: fields.text({
          label: "Descripción",
          multiline: true,
          validation: { isRequired: true },
        }),
        image: fields.image({
          label: "Imagen o captura del proyecto",
          directory: "public/projects",
          publicPath: "/projects/",
        }),
        status: fields.select({
          label: "Estado del proyecto",
          options: PROJECT_STATUSES.map((status) => ({
            label: status,
            value: status,
          })),
          defaultValue: "En desarrollo",
        }),
        featured: fields.checkbox({
          label: "Mostrar en proyectos destacados de Inicio",
          defaultValue: true,
        }),
        technologies: fields.array(fields.text({ label: "Tecnología" }), {
          label: "Tecnologías utilizadas",
          itemLabel: (props) => props.value || "Tecnología",
        }),
        github: fields.url({
          label: "Repositorio GitHub (dejar vacío si aún no está publicado)",
        }),
        demo: fields.url({
          label: "Demo o documentación (dejar vacío si aún no existe)",
        }),
        relatedPosts: fields.array(
          fields.relationship({
            label: "Artículo relacionado",
            collection: "posts",
          }),
          {
            label: "Artículos relacionados",
            itemLabel: (props) => props.value || "Artículo",
          }
        ),
        instagramSeries: fields.url({
          label: "Serie de publicaciones en Instagram (opcional)",
        }),
        createdAt: fields.date({
          label: "Fecha de creación",
          validation: { isRequired: true },
        }),
        updatedAt: fields.date({
          label: "Fecha de última actualización (opcional)",
        }),
        isDemo: fields.checkbox({
          label: "Marcar como proyecto de demostración",
          defaultValue: false,
        }),
      },
    }),
  },
});
