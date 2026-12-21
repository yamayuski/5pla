import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 治験施設の観察室と廊下（x=-2.5〜2.5, z=0〜11）。ベッド bed, 記録用紙 kiroku, 点滴スタンド tenteki, 体温計 taion, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d8");
  const wall = b.mat("#a8b0b0");
  const ceil = b.mat("#0a0e0e");
  b.room("ch", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 0.6, 2.0], [-1.4, 0.3, 3.0], b.mat("#e0e8e8")));
  b.register("kiroku", b.box("kiroku", [0.4, 0.05, 0.3], [-1.4, 0.95, 5.0], b.mat("#f0f0e8")));
  b.register("tenteki", b.box("tenteki", [0.1, 1.8, 0.1], [1.6, 0.9, 5.8], b.mat("#c0c8c8")));
  b.register("taion", b.box("taion", [0.3, 0.1, 0.1], [1.8, 0.95, 8.0], b.mat("#d0d0e0")));
  b.sign("ch-s", ["観察室", "被験者　外出　不可　就寝　二十一時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0e0e", fg: "#e8fff8" });
  b.lamp("ch", [0, 2.5999999999999996, 3.3], "#e8fff8", 0.09, 6, true);
  b.lamp("ch", [0, 2.5999999999999996, 7.699999999999999], "#e8fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ch-hito", [0.0, 0, 9.4], { ...fig, cloth: "#010202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ch-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
