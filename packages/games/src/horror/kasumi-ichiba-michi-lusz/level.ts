import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 霧の峠道の休憩小屋（x=-3〜3, z=0〜12）。道標 shirube, 地蔵 jizo, 水筒 suitou, 地図 chizu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58606a");
  const wall = b.mat("#6a7480");
  const ceil = b.mat("#2a3038");
  b.room("ks", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0e12"), { locked: true, interactive: false });
  b.register("shirube", b.box("shirube", [0.2, 1.6, 0.2], [-2.4, 0.8, 3], b.mat("#806848")));
  b.register("jizo", b.box("jizo", [0.5, 0.8, 0.5], [2.5, 0.4, 5], b.mat("#808078")));
  b.register("suitou", b.box("suitou", [0.2, 0.3, 0.2], [-2.3, 0.85, 7.5], b.mat("#406080")));
  b.register("chizu", b.box("chizu", [0.6, 0.03, 0.45], [2.4, 0.9, 9.5], b.mat("#d8d0b8")));
  b.sign("ks-s", ["休憩小屋", "頂上まで　二十分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#384450", fg: "#e8f4ff" });
  b.lamp("ks", [0, 2.4, 3.5999999999999996], "#c8d8e8", 0.09, 6, true);
  b.lamp("ks", [0, 2.4, 8.399999999999999], "#c8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kasumi-hito", [-1.6, 0, 9], { ...fig, cloth: "#1c2430", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kasumi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
