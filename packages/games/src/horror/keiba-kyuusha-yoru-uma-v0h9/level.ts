import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地方の競走馬の厩舎（x=-3〜3, z=0〜13）。馬房 bobo, 飼い葉桶 kaiba, 鞍 kura, 蹄鉄 teitetsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a4c");
  const ceil = b.mat("#2a2214");
  b.room("kb", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("bobo", b.box("bobo", [1.4, 1.8, 0.3], [-1.8, 0.9, 3.5], b.mat("#806040")));
  b.register("kaiba", b.box("kaiba", [0.8, 0.4, 0.4], [2.4, 0.2, 5.5], b.mat("#907050")));
  b.register("kura", b.box("kura", [0.6, 0.4, 0.9], [-2.4, 1.0, 8.5], b.mat("#503018")));
  b.register("teitetsu", b.box("teitetsu", [0.3, 0.05, 0.3], [2.5, 0.9, 10.5], b.mat("#808080")));
  b.sign("kb-s", ["厩舎", "在厩馬　六頭　夜間巡回"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#382c18", fg: "#fff0c8" });
  b.lamp("kb", [0, 2.8, 3.9], "#f0d8a0", 0.09, 6, true);
  b.lamp("kb", [0, 2.8, 9.1], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uma-hito", [-1.8, 0, 10], { ...fig, cloth: "#140c04", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uma-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
