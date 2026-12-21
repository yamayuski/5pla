import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の学習塾の採点室（x=-2.5〜2.5, z=0〜10）。答案の束 tousou, 赤ペン akapen, 時計 tokei, 解答集 kaitou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8b8");
  const wall = b.mat("#e0e0d0");
  const ceil = b.mat("#a0a090");
  b.room("ts", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("tousou", b.box("tousou", [0.5, 0.1, 0.7], [0, 0.8, 3], b.mat("#f8f8f0")));
  b.register("akapen", b.box("akapen", [0.05, 0.15, 0.05], [0.6, 0.88, 3], b.mat("#d02020")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.05], [2.4, 2.0, 6], b.mat("#e0e0d0")));
  b.register("kaitou", b.box("kaitou", [0.3, 0.05, 0.4], [-2.2, 0.85, 5], b.mat("#f0e8d0")));
  b.sign("ts-s", ["採点室", "採点　関係者のみ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a0a090", fg: "#fffff0" });
  b.lamp("ts", [0, 2.4, 3.0], "#f8fff0", 0.09, 6, true);
  b.lamp("ts", [0, 2.4, 7.0], "#f8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ts-hito", [1.5, 0, 7.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ts-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
