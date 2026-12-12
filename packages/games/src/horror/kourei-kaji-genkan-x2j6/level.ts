import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 実家の玄関と廊下（x=-2.5〜2.5, z=0〜12）。靴箱 getabako, たたきの靴 kutsu, 傘立て kasa3, 玄関の鍵 genkan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b090");
  const wall = b.mat("#8a7a58");
  const ceil = b.mat("#a89870");
  b.room("gk", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050404"), { locked: true, interactive: false });
  b.register("getabako", b.box("getabako", [1.6, 1.2, 0.4], [-1.5, 0.6, 3.5], b.mat("#7a5a38")));
  b.register("kutsu", b.box("kutsu", [0.8, 0.15, 0.4], [1.5, 0.07, 4.5], b.mat("#2a2a2a")));
  b.register("kasa3", b.box("kasa3", [0.4, 0.8, 0.4], [-2.0, 0.4, 7.5], b.mat("#4a4a6a")));
  b.register("genkan", b.box("genkan", [0.9, 2.0, 0.1], [0.0, 1.0, 11.4], b.mat("#6a4a30")));
  b.sign("gk-s", ["玄関", "ただいま　おかえり"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a89a6a", fg: "#402010" });
  b.lamp("gk", [0, 2.4, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("gk", [0, 2.4, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gest", [-1.2, 0, 9.4], { ...fig, cloth: "#2a2a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gest2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
