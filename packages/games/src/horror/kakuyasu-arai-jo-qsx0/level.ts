import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コイン洗車場（x=-3〜3, z=0〜12）。洗車ブース booth10, 高圧ガン gun, コイン投入機 coin, 掃除機 vacuum, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58606a");
  const wall = b.mat("#78808a");
  const ceil = b.mat("#383e46");
  b.room("sa", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c10"), { locked: true, interactive: false });
  b.register("booth10", b.box("booth10", [1.8, 1.4, 3.6], [-1.8, 0.7, 5], b.mat("#8a1a1a")));
  b.register("gun", b.box("gun", [0.3, 0.3, 0.5], [2.5, 0.9, 3.5], b.mat("#e0c020")));
  b.register("coin", b.box("coin", [0.5, 1.2, 0.4], [2.6, 0.6, 7.5], b.mat("#7a7a80")));
  b.register("vacuum", b.box("vacuum", [0.5, 1.0, 0.5], [-2.5, 0.5, 9], b.mat("#3a5a8a")));
  b.sign("sa-s", ["洗車場", "二十四時間営業　コイン式"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a7ac0", fg: "#ffffff" });
  b.lamp("sa", [0, 3.1999999999999997, 3.5999999999999996], "#d0f0ff", 0.09, 6, true);
  b.lamp("sa", [0, 3.1999999999999997, 8.399999999999999], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenmae", [1.6, 0, 9.6], { ...fig, cloth: "#d0d0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenmae2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
