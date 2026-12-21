import path from "node:path";
import { defineConfig, lazyPlugins } from "vite-plus";
import { VitePWA } from "vite-plugin-pwa";
import { horrorList } from "../../packages/games/horror-list-plugin.js";

// horror/<slug>/ だけでできたチャンク（各作品の実体）。プリキャッシュせずアクセス時にキャッシュする
const HORROR_GAME_MODULE = /\/packages\/games\/src\/horror\/[^/]+\//;

// https://vite.dev/config/
export default defineConfig({
  base: "/5pla",
  plugins: lazyPlugins(() => [
    horrorList(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      devOptions: {
        enabled: true,
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
        globIgnores: ["**/assets/horror/**"],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/horror\//,
            handler: "CacheFirst",
            options: {
              cacheName: "horror-games",
              expiration: { maxEntries: 300 },
            },
          },
        ],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
      },
    }),
  ]),
  build: {
    rollupOptions: {
      output: {
        chunkFileNames: (chunk) =>
          chunk.moduleIds.length > 0 && chunk.moduleIds.every((id) => HORROR_GAME_MODULE.test(id))
            ? "assets/horror/[name]-[hash].js"
            : "assets/[name]-[hash].js",
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    headers: {
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "x-xss-protection": "1; mode=block",
    },
  },
});
