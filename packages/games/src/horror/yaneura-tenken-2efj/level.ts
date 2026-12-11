import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋根裏（x=-3〜3, z=0〜12）。梁 hari, 断熱材 dannetsu, 古い行李 kori, 点検口 tenkenkou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a46");
  const wall = b.mat("#8a7a60");
  const ceil = b.mat("#3a2e1e");
  b.room("yu", [0, 0, 6.0], 6, 12, 1.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 1.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0804"), { locked: true, interactive: false });
  b.register("hari", b.box("hari", [5.0, 0.3, 0.3], [0, 0.5, 4], b.mat("#4a3a28")));
  b.register("dannetsu", b.box("dannetsu", [1.6, 0.5, 1.4], [-2.0, 0.25, 6], b.mat("#d8b0b0")));
  b.register("kori", b.box("kori", [0.8, 0.5, 0.6], [2.2, 0.25, 8], b.mat("#8a6a40")));
  b.register("tenkenkou", b.box("tenkenkou", [0.8, 0.05, 0.8], [0, 0.03, 10.5], b.mat("#6a6a60")));
  b.sign("yu-s", ["屋根裏", "配線点検　足元注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08030", fg: "#201800" });
  b.lamp("yu", [0, 1.7, 3.5999999999999996], "#ffd890", 0.09, 6, true);
  b.lamp("yu", [0, 1.7, 8.399999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sumibito", [1.4, 0, 9.0], { ...fig, cloth: "#2a2218", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sumibito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
