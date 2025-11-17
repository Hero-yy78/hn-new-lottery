import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import compression from "vite-plugin-compression";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import autoprefixer from "autoprefixer";

// 允许通过环境变量覆盖目标地址与 Cookie
const TARGET = process.env.VITE_HT_TARGET || "https://d3.me9232.xyz";
const PK_TOKEN =
  process.env.VITE_PK_TOKEN || "1CD29968F94E491E3229F883E28A372C";
const LOGIN_SECURITY_CODE =
  process.env.VITE_LOGIN_SECURITY_CODE || "0C68D7D1A32891A7397E9378803CC23C";
const SECURITY_CODE =
  process.env.VITE_SECURITY_CODE || "qsx55ltb3v1n5o58170bh4m==";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 开发环境把仓库根目录的 qx/ 映射到 /legacy，便于渐进迁移旧静态资源
function legacyStatic() {
  return {
    name: "legacy-static",
    configureServer(server) {
      const legacyRoot = path.resolve(__dirname, "../qx");
      const mime: Record<string, string> = {
        ".html": "text/html; charset=utf-8",
        ".htm": "text/html; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".gif": "image/gif",
        ".ico": "image/x-icon",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
        ".ttf": "font/ttf",
      };
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith("/legacy/")) return next();
        const rel = req.url.replace("/legacy", "");
        const filePath = path.resolve(legacyRoot, "." + rel);
        if (!filePath.startsWith(legacyRoot)) return next();
        fs.stat(filePath, (err, stat) => {
          if (err || !stat.isFile()) return next();
          const ext = path.extname(filePath).toLowerCase();
          res.statusCode = 200;
          res.setHeader(
            "Content-Type",
            mime[ext] || "application/octet-stream"
          );
          fs.createReadStream(filePath).pipe(res);
        });
      });
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [vue(), legacyStatic(), tailwindcss(), compression()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "https://cs.test9wrgames.com/",
        // target: "https://report.yongwang688.com/",
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    postcss: {
      plugins: [autoprefixer()],
    },
  },
});
