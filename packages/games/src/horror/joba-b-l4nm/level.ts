import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 厩舎の通路と馬房（x=-2〜2, z=0〜12）。飼い葉桶 kaiba, 鞍掛け kura, 馬房の扉 bobo, 乾草の山 kusa, 外への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#6a5a3e");
  const ceil = b.mat("#1e1810");
  b.room("jb", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kaiba", b.box("kaiba", [1.0, 0.5, 0.5], [-1.6, 0.25, 2.8], b.mat("#6a4a28")));
  b.register("kura", b.box("kura", [0.8, 0.5, 0.4], [1.8, 1.3, 4.6], b.mat("#5a3a20")));
  b.register("bobo", b.box("bobo", [0.1, 1.8, 1.2], [-1.9, 0.9, 7.0], b.mat("#7a5a38")));
  b.register("kusa", b.box("kusa", [1.4, 1.0, 1.2], [1.2, 0.5, 9.0], b.mat("#c8b060")));
  b.sign("jb-s", ["厩舎", "夜間　馬房に　立ち入らないこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e1810", fg: "#ffe0a0" });
  b.lamp("jb", [0, 2.8, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("jb", [0, 2.8, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#050402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
