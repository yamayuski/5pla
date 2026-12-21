import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋根裏（x=-3〜3, z=0〜12）。梁 hari, 雨漏り桶 oke, 古い行李 kori, 煙出し kemuri, 出口 exit-door（階段口の蓋）。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#584030");
  const wall = b.mat("#785848");
  const ceil = b.mat("#2c1c10");
  b.room("yn", [0, 0, 6.0], 6, 12, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("hari", b.box("hari", [0.3, 0.3, 3.0], [-2.0, 1.8, 4], b.mat("#402818")));
  b.register("oke", b.box("oke", [0.5, 0.3, 0.5], [2.2, 0.15, 4.5], b.mat("#707878")));
  b.register("kori", b.box("kori", [1.0, 0.5, 0.6], [-2.4, 0.25, 8], b.mat("#8a6838")));
  b.register("kemuri", b.box("kemuri", [0.6, 0.1, 0.6], [2.3, 2.1, 9.5], b.mat("#201810")));
  b.sign("yn-s", ["屋根裏", "天井が低いので注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#806040", fg: "#fff0d8" });
  b.lamp("yn", [0, 2.0, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("yn", [0, 2.0, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yane-h", [1.6, 0, 9.6], { ...fig, cloth: "#301810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yane-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
