import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";

/** Serves the Python interpreter (Pyodide) from node_modules, without relying on a CDN. */
const pyodide = (): Plugin => {
  const files: Record<string, string> = {
    "pyodide.mjs": "text/javascript",
    "pyodide.asm.mjs": "text/javascript",
    "pyodide.asm.wasm": "application/wasm",
    "python_stdlib.zip": "application/zip",
    "pyodide-lock.json": "application/json",
  };
  const source = (name: string) => path.resolve(__dirname, "node_modules/pyodide", name);
  return {
    name: "pyodide-assets",
    configureServer(server) {
      server.middlewares.use("/pyodide", (req, res, next) => {
        const name = (req.url ?? "").split("?")[0].slice(1);
        if (!files[name]) return next();
        res.setHeader("Content-Type", files[name]);
        fs.createReadStream(source(name)).pipe(res);
      });
    },
    generateBundle() {
      for (const name of Object.keys(files))
        this.emitFile({ type: "asset", fileName: `pyodide/${name}`, source: fs.readFileSync(source(name)) });
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    pyodide(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  worker: { format: "es" },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
