import { defineConfig } from "vite-plus";
import { horrorList } from "./horror-list-plugin";

export default defineConfig({
  plugins: [horrorList()],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
