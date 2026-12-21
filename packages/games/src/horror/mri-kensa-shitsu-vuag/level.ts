import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** MRI検査室（x=-3〜3, z=0〜12）。MRI装置 mri, 寝台 daiza2, 操作室の窓 soukamado, 磁場警告 jiba, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d8");
  const wall = b.mat("#e8eef4");
  const ceil = b.mat("#9098a0");
  b.room("mr", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242a30"), { locked: true, interactive: false });
  b.register("mri", b.box("mri", [1.8, 1.8, 1.4], [-1.6, 0.9, 4], b.mat("#e0e4e8")));
  b.register("daiza2", b.box("daiza2", [0.7, 0.5, 2.0], [-1.6, 0.5, 5.5], b.mat("#d0d4d8")));
  b.register("soukamado", b.box("soukamado", [1.4, 0.8, 0.1], [2.9, 1.5, 5], b.mat("#304050")));
  b.register("jiba", b.box("jiba", [0.8, 0.5, 0.1], [2.9, 1.6, 9], b.mat("#e0c020")));
  b.sign("mr-s", ["検査室", "磁場　強磁性体持込禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#e0c020", fg: "#202020" });
  b.lamp("mr", [0, 2.6999999999999997, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("mr", [0, 2.6999999999999997, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja-m", [1.8, 0, 9.8], { ...fig, cloth: "#a0b0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja-m2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
