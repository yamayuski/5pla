import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下駐車場（x=-4〜4, z=0〜15）。精算機 seisan, 柱の番号 hashira, 軽自動車 kuruma, 非常電話 denwa, 階段室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585858");
  const wall = b.mat("#686868");
  const ceil = b.mat("#282828");
  b.room("cc", [0, 0, 7.5], 8, 15, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.5, 1.4, 0.4], [-3.5, 0.7, 3.0], b.mat("#406080")));
  b.register("hashira", b.box("hashira", [0.6, 2.8, 0.6], [2.0, 1.4, 6.0], b.mat("#808080")));
  b.register("kuruma", b.box("kuruma", [1.6, 1.2, 3.4], [-2.5, 0.6, 9.0], b.mat("#a0a0a0")));
  b.register("denwa", b.box("denwa", [0.3, 0.5, 0.2], [3.9, 1.4, 12.0], b.mat("#c02020")));
  b.sign("cc-s", ["駐車場", "B５　出口　まっすぐ　（B１へ）"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#206040", fg: "#ffffff" });
  b.lamp("cc", [0, 2.5999999999999996, 4.5], "#f0f0e0", 0.09, 6, true);
  b.lamp("cc", [0, 2.5999999999999996, 10.5], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cc-hito", [0.0, 0, 13.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cc-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
