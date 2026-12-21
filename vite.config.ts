import { defineConfig } from "vite-plus";
import { horrorList } from "./packages/games/horror-list-plugin.js";

export default defineConfig({
  // ルートの vp test でも virtual:horror-list を解決する
  plugins: [horrorList()],
  // shortcut: oxfmt wants to rewrite the horror kits that just landed on main, leave them until a format-only pass
  fmt: {
    ignorePatterns: ["packages/games/**", "docs/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
