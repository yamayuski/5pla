import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高速道路の料金所ブース（x=-2.5〜2.5, z=0〜9）。ETCバー bar, 精算機 seisan, 通行記録の画面 kiroku, 灰皿 haizara, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585860");
  const wall = b.mat("#686870");
  const ceil = b.mat("#303038");
  b.room("ry", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("bar", b.box("bar", [2.2, 0.1, 0.1], [0, 1.0, 2.5], b.mat("#e0e0e0")));
  b.register("seisan", b.box("seisan", [0.6, 1.2, 0.5], [-2.0, 0.6, 4], b.mat("#404860")));
  b.register("kiroku", b.box("kiroku", [0.6, 0.4, 0.1], [2.2, 1.3, 5.5], b.mat("#102030")));
  b.register("haizara", b.box("haizara", [0.2, 0.1, 0.2], [-1.2, 0.95, 7], b.mat("#a0a0a0")));
  b.sign("ry-s", ["料金所", "本日の　通行台数　００　（係員　不在）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#303040", fg: "#e8f0ff" });
  b.lamp("ry", [0, 2.1999999999999997, 2.6999999999999997], "#d0e0ff", 0.09, 6, true);
  b.lamp("ry", [0, 2.1999999999999997, 6.3], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ry-hito", [0.0, 0, 7.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ry-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
