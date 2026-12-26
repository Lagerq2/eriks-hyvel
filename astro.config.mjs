import { defineConfig } from "astro/config";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let hasTailwind = true;
try {
  require.resolve("@tailwindcss/vite");
} catch {
  hasTailwind = false;
}
const domain =
  process.env.PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL);
export default defineConfig({
  site: domain || undefined,
  devToolbar: { enabled: false },
  vite: {
    plugins: hasTailwind ? [(await import("@tailwindcss/vite")).default()] : [],
    resolve: {
      alias: {
        "site-utilities": new URL(
          hasTailwind
            ? "./src/styles/tailwind.css"
            : "./src/styles/offline.css",
          import.meta.url,
        ).pathname,
      },
    },
  },
});
