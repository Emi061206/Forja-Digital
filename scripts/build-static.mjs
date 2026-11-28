import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

/**
 * Limpia `.next` antes de compilar en modo estático para que residuos del modo
 * desarrollo (`npm run dev`, como rutas `.cms.*` o `_error` de dev) nunca entren
 * en conflicto con la exportación estática `out/` para Firebase Hosting.
 */
const nextDir = path.join(process.cwd(), ".next");
fs.rmSync(nextDir, { recursive: true, force: true });

const nextCli = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");

const child = spawn(process.execPath, [nextCli, "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_STATIC_EXPORT: "true",
  },
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
