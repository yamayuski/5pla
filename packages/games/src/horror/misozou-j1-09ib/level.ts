import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 味噌蔵の仕込み場（x=-3〜3, z=0〜12）。大樽 taruM, 櫂 kai, 温度計 ondo, 重石の山 omoshi, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#7a6a58");
  const ceil = b.mat("#3a2a1c");
  b.room("mz", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("taruM", b.box("taruM", [1.6, 1.8, 1.6], [-1.8, 0.9, 3], b.mat("#7a5a30")));
  b.register("kai", b.box("kai", [0.2, 1.6, 0.2], [2.4, 0.8, 5], b.mat("#a08850")));
  b.register("ondo", b.box("ondo", [0.2, 0.5, 0.1], [-2.8, 1.3, 7.5], b.mat("#d0d0c0")));
  b.register("omoshi", b.box("omoshi", [1.2, 0.8, 1.2], [2.0, 0.4, 9.5], b.mat("#707068")));
  b.sign("mz-s", ["仕込み場", "蓋を　開けるな　発酵中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483018", fg: "#ffe8b0" });
  b.lamp("mz", [0, 3.1999999999999997, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("mz", [0, 3.1999999999999997, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mz-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
