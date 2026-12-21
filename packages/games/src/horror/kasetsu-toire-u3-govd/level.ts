import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 造成地の仮設トイレ列（x=-3〜3, z=0〜12）。一号機 toire1, 二号機 toire2, 手洗い tearai, 資材 shizai, 現場事務所の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605848");
  const wall = b.mat("#706858");
  const ceil = b.mat("#282418");
  b.room("kt", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("toire1", b.box("toire1", [1.0, 2.2, 1.0], [-2.0, 1.1, 3.0], b.mat("#2080c0")));
  b.register("toire2", b.box("toire2", [1.0, 2.2, 1.0], [-2.0, 1.1, 6.0], b.mat("#2080c0")));
  b.register("tearai", b.box("tearai", [0.6, 0.9, 0.4], [2.0, 0.45, 5.0], b.mat("#c0c0c0")));
  b.register("shizai", b.box("shizai", [1.2, 0.8, 1.2], [1.8, 0.4, 8.5], b.mat("#806030")));
  b.sign("kt-s", ["仮設トイレ", "使用中　　　使用中　　　使用中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c02020", fg: "#ffe0e0" });
  b.lamp("kt", [0, 3.1999999999999997, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("kt", [0, 3.1999999999999997, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
