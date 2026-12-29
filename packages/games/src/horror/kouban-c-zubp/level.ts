import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の交番の詰所と奥の休憩室（x=-2〜2, z=0〜9）。遺失物の棚 ishitsu, 掲示板 tehai, 机の無線 musen, 自転車 jitensha2, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a090");
  const wall = b.mat("#808070");
  const ceil = b.mat("#202420");
  b.room("kb", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("ishitsu", b.box("ishitsu", [1.2, 1.8, 0.4], [-1.7, 0.9, 2.6], b.mat("#6a6a5a")));
  b.register("tehai", b.box("tehai", [0.9, 0.7, 0.1], [1.9, 1.5, 4.0], b.mat("#e0d8b0")));
  b.register("musen", b.box("musen", [0.5, 0.3, 0.3], [1.5, 0.9, 5.8], b.mat("#303830")));
  b.register("jitensha2", b.box("jitensha2", [1.4, 0.9, 0.4], [-1.5, 0.45, 7.0], b.mat("#4a5a70")));
  b.sign("kb-s", ["交番", "落とし物は　拾得日と　場所を　ご記入ください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#202420", fg: "#e8f0d0" });
  b.lamp("kb", [0, 2.4, 2.6999999999999997], "#e8f0d0", 0.09, 6, true);
  b.lamp("kb", [0, 2.4, 6.3], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 7.8], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
