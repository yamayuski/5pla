import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 免許センターの待合と検査室（x=-3〜3, z=0〜12）。視力検査機 shiryoku, 番号札機 fudaki, 受付窓口 madoguchi, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9090");
  const wall = b.mat("#a0a8a8");
  const ceil = b.mat("#c0c8c8");
  b.room("mk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c0c"), { locked: true, interactive: false });
  b.register("shiryoku", b.box("shiryoku", [0.6, 1.3, 0.6], [-2.2, 0.65, 4], b.mat("#404848")));
  b.register("fudaki", b.box("fudaki", [0.5, 1.1, 0.4], [2.5, 0.55, 3.5], b.mat("#c0c0c0")));
  b.register("madoguchi", b.box("madoguchi", [2.0, 1.0, 0.5], [-1.5, 0.5, 9], b.mat("#707878")));
  b.register("keiji", b.box("keiji", [1.0, 0.8, 0.1], [2.9, 1.6, 7], b.mat("#d0d8d0")));
  b.sign("mk-s", ["免許センター", "更新受付　本日終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#506060", fg: "#f0ffff" });
  b.lamp("mk", [0, 2.5999999999999996, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("mk", [0, 2.5999999999999996, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hikari-hito", [1.6, 0, 10.0], { ...fig, cloth: "#202828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hikari-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
