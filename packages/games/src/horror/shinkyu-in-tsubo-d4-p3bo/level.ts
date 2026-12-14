import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな鍼灸院の施術室（x=-3〜3, z=0〜9）。施術台 daiza, 鍼の箱 hari, ツボの人形 tsubo, もぐさ mogusa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8b0");
  const wall = b.mat("#d0d8c0");
  const ceil = b.mat("#a0a890");
  b.room("sk", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070806"), { locked: true, interactive: false });
  b.register("daiza", b.box("daiza", [0.9, 0.5, 2.0], [-0.5, 0.25, 3], b.mat("#e8e8e0")));
  b.register("hari", b.box("hari", [0.4, 0.1, 0.2], [2.3, 0.9, 2.5], b.mat("#c8c8b8")));
  b.register("tsubo", b.box("tsubo", [0.3, 1.0, 0.2], [-2.4, 0.5, 6], b.mat("#d8c8a0")));
  b.register("mogusa", b.box("mogusa", [0.2, 0.15, 0.2], [2.2, 0.9, 6.5], b.mat("#8a7a50")));
  b.sign("sk-s", ["鍼灸院", "本日の　施術　最終　一名"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#8a9478", fg: "#f4ffe8" });
  b.lamp("sk", [0, 2.3, 2.6999999999999997], "#f0ffe0", 0.09, 6, true);
  b.lamp("sk", [0, 2.3, 6.3], "#f0ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [1.8, 0, 7.6], { ...fig, cloth: "#10140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
