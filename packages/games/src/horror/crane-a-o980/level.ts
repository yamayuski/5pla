import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ガントリークレーンの運転室と通路（x=-2〜2, z=0〜9）。操作レバー reba, 無線機 musen, 窓 mado, 点検札 tenken, 梯子口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58606a");
  const wall = b.mat("#3a4048");
  const ceil = b.mat("#080a10");
  b.room("cr", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("reba", b.box("reba", [0.5, 0.9, 0.5], [-1.2, 0.45, 2.2], b.mat("#a03030")));
  b.register("musen", b.box("musen", [0.6, 0.4, 0.3], [1.4, 1.0, 3.8], b.mat("#303840")));
  b.register("mado", b.box("mado", [2.0, 1.0, 0.1], [0.0, 1.4, 5.6], b.mat("#101820")));
  b.register("tenken", b.box("tenken", [0.8, 0.6, 0.1], [-1.8, 1.5, 7.2], b.mat("#e0e0c0")));
  b.sign("cr-s", ["クレーン", "作業中　地上立入禁止"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#101820", fg: "#c0d8ff" });
  b.lamp("cr", [0, 2.4, 2.6999999999999997], "#c0d8ff", 0.09, 6, true);
  b.lamp("cr", [0, 2.4, 6.3], "#c0d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cr-hito", [0.0, 0, 7.6], { ...fig, cloth: "#02040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cr-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
