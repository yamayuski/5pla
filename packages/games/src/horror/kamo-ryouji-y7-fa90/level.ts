import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 猟師小屋（x=-2〜2, z=0〜7）。のぞき窓 nozoki, 猟具 ryougu, 茶道具 cha, 記録帳 kiroku, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605038");
  const wall = b.mat("#706048");
  const ceil = b.mat("#302418");
  b.room("km", [0, 0, 3.5], 4, 7, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("nozoki", b.box("nozoki", [1.0, 0.3, 0.1], [0.0, 1.3, 6.7], b.mat("#202020")));
  b.register("ryougu", b.box("ryougu", [0.4, 1.2, 0.3], [-1.7, 0.6, 2.5], b.mat("#504030")));
  b.register("cha", b.box("cha", [0.5, 0.3, 0.4], [1.6, 0.2, 3.5], b.mat("#a08050")));
  b.register("kiroku", b.box("kiroku", [0.5, 0.1, 0.4], [-1.4, 0.9, 5.0], b.mat("#e0d8b0")));
  b.sign("km-s", ["鴨場", "静かに　鴨が　寄るまで　待つこと"], [0.9, 0.45], [0, 2.3, 6.9], Math.PI, { bg: "#504020", fg: "#f0e0b0" });
  b.lamp("km", [0, 2.0, 2.1], "#e0d0a0", 0.09, 6, true);
  b.lamp("km", [0, 2.0, 4.8999999999999995], "#e0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 5.6], { ...fig, cloth: "#060604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 6.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
