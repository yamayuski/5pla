import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { ViteDevServer } from "vite";

const ID = "virtual:horror-list";
const RESOLVED = `\0${ID}`;
const HORROR_DIR = fileURLToPath(new URL("./src/horror/", import.meta.url));

export interface HorrorListEntry {
  slug: string;
  title: string;
}

/** horror/<slug>/index.ts がある作品を走査し、一覧に要る slug と title だけを集める（config.ts は import せず静的に読む） */
export function scanHorrorEntries(dir = HORROR_DIR): HorrorListEntry[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(`${dir}/${d.name}/index.ts`))
    .map((d): HorrorListEntry => {
      const configPath = `${dir}/${d.name}/config.ts`;
      if (!existsSync(configPath)) {
        return { slug: d.name, title: d.name };
      }
      const source = readFileSync(configPath, "utf8");
      const body = source.slice(Math.max(0, source.indexOf("export const config")));
      const literal = /^\s*title:\s*("(?:\\.|[^"\\\n])*")/m.exec(body)?.[1];
      if (!literal) {
        throw new Error(`horror-list: ${d.name}/config.ts の config.title を文字列リテラルで読めない`);
      }
      return { slug: d.name, title: JSON.parse(literal) as string };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug, "en"));
}

/** `virtual:horror-list` をビルド時に確定させる Vite プラグイン。各作品の実体は registry.ts が遅延 import する */
export function horrorList() {
  return {
    name: "5pla-horror-list",
    // dev サーバーで作品の追加・削除・タイトル変更を一覧に反映する
    configureServer(server: ViteDevServer) {
      const refresh = (file: string) => {
        if (!/\/src\/horror\/[^/]+\/(index|config)\.ts$/.test(file)) {
          return;
        }
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: "full-reload" });
        }
      };
      server.watcher.add(HORROR_DIR);
      server.watcher.on("add", refresh).on("unlink", refresh).on("change", refresh);
    },
    resolveId(id: string) {
      return id === ID ? RESOLVED : undefined;
    },
    load(id: string) {
      if (id !== RESOLVED) {
        return undefined;
      }
      return `export const horrorEntries = JSON.parse(${JSON.stringify(JSON.stringify(scanHorrorEntries()))});`;
    },
  };
}
