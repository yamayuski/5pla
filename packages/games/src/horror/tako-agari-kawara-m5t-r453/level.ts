import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夕暮れから夜の河川敷（x=-3〜3, z=0〜16 の細長い土手道）。糸巻き ito, 凧の糸 string, ベンチ bench, 街灯 gaito, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5238");
  const wall = b.mat("#585e48");
  const ceil = b.mat("#14161e");
  b.room("tg", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("ito", b.box("ito", [0.3, 0.3, 0.3], [-1.0, 0.3, 2.0], b.mat("#c8b890")));
  b.register("string", b.box("string", [0.02, 2.2, 0.02], [0, 1.1, 6], b.mat("#f0f0f0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.4], [2.4, 0.25, 8], b.mat("#705030")));
  b.register("gaito", b.box("gaito", [0.15, 3.0, 0.15], [-2.4, 1.5, 12], b.mat("#404040")));
  b.sign("tg-s", ["河川敷", "凧揚げ　可　（夕方まで）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#383e2c", fg: "#f0f8d0" });
  b.lamp("tg", [0, 3.8, 4.8], "#c8d0f0", 0.09, 6, true);
  b.lamp("tg", [0, 3.8, 11.2], "#c8d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tg-hito", [0.0, 0, 13.0], { ...fig, cloth: "#0c0e12", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tg-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
