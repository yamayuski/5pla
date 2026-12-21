import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテルの披露宴控室（x=-3〜3, z=0〜11）。引き出物の山 hikide, 芳名帳 houmei, 花嫁の衣装 ishou, 姿見 mirror, 宴会場への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8b8");
  const wall = b.mat("#e8d8c8");
  const ceil = b.mat("#8a7a6a");
  b.room("hk", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("hikide", b.box("hikide", [1.2, 0.8, 0.6], [-2.0, 0.4, 3], b.mat("#f0e8e0")));
  b.register("houmei", b.box("houmei", [0.5, 0.9, 0.4], [2.2, 0.45, 4], b.mat("#d8c890")));
  b.register("ishou", b.box("ishou", [0.7, 1.8, 0.5], [-2.3, 0.9, 7], b.mat("#f8f8f8")));
  b.register("mirror", b.box("mirror", [1.0, 1.8, 0.05], [2.5, 1.0, 9], b.mat("#b0c0c8")));
  b.sign("hk-s", ["控室", "新郎新婦　お色直し　中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#887868", fg: "#fff8e8" });
  b.lamp("hk", [0, 2.8, 3.3], "#fff4e8", 0.09, 6, true);
  b.lamp("hk", [0, 2.8, 7.699999999999999], "#fff4e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 9.5], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
