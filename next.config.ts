import path from "node:path";
import type { NextConfig } from "next";

/**
 * Cuando `NEXT_STATIC_EXPORT === "true"` (usado en `npm run build` para Firebase Hosting Plan Spark),
 * Next.js genera la carpeta estática `out/` e ignora las rutas administrativas `.cms.tsx` / `.cms.ts`
 * para que no fallen por requerir servidor Node.
 *
 * En desarrollo local (`npm run dev`), `.cms.tsx` y `.cms.ts` están activos para editar
 * todo el contenido visualmente desde `http://localhost:3000/keystatic`.
 */
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname),
  output: isStaticExport ? "export" : undefined,
  pageExtensions: isStaticExport
    ? ["tsx", "ts"]
    : ["cms.tsx", "cms.ts", "tsx", "ts"],
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
