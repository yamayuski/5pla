import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い碁会所の対局室（x=-3〜3, z=0〜11）。碁盤 goban, 碁笥 goke, 時計 tokei, 棋譜 kifu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a4c");
  const ceil = b.mat("#2c2418");
  b.room("gk", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("goban", b.box("goban", [1.2, 0.4, 1.2], [-1.6, 0.2, 3], b.mat("#c09858")));
  b.register("goke", b.box("goke", [0.4, 0.3, 0.4], [2.4, 0.15, 4.8], b.mat("#503820")));
  b.register("tokei", b.box("tokei", [0.5, 0.3, 0.2], [-2.5, 1.4, 7], b.mat("#a09080")));
  b.register("kifu", b.box("kifu", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#e0d8c0")));
  b.sign("gk-s", ["碁会所", "本日の対局　貸切"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#402c18", fg: "#fff0d0" });
  b.lamp("gk", [0, 2.5, 3.3], "#f0d8a0", 0.09, 6, true);
  b.lamp("gk", [0, 2.5, 7.699999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("goban-hito", [-1.6, 0, 8.6], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("goban-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
