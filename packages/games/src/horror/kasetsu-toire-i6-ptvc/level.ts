import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 避難所の仮設トイレ区画（x=-3〜3, z=0〜13）。トイレの扉 toire, 手洗い tearai, ポリタンク tanku, 掲示 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a9a8a");
  const wall = b.mat("#8aaa9a");
  const ceil = b.mat("#3a4a40");
  b.room("rt", [0, 0, 6.5], 6, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020403"), { locked: true, interactive: false });
  b.register("toire", b.box("toire", [0.1, 2.0, 0.9], [-2.8, 1.0, 3], b.mat("#406858")));
  b.register("tearai", b.box("tearai", [1.0, 0.9, 0.4], [2.5, 0.45, 5], b.mat("#b0b8b8")));
  b.register("tanku", b.box("tanku", [0.5, 0.8, 0.5], [-2.4, 0.4, 8], b.mat("#e0e8f0")));
  b.register("keiji", b.box("keiji", [1.0, 1.1, 0.06], [2.8, 1.5, 9.5], b.mat("#c0b890")));
  b.sign("rt-s", ["仮設トイレ", "使用中　（順番に　お待ちください）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#802020", fg: "#ffd0d0" });
  b.lamp("rt", [0, 2.4, 3.9], "#c8f0e0", 0.09, 6, true);
  b.lamp("rt", [0, 2.4, 9.1], "#c8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rt-hito", [0.0, 0, 11.4], { ...fig, cloth: "#060808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rt-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
