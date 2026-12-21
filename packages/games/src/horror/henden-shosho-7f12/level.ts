import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 変電所の構内と制御室（x=-3〜3, z=0〜12）。変圧器 hen, 配電盤 haiden, 碍子の列 gaishi, 巡視日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#30343a");
  b.room("hs", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c10"), { locked: true, interactive: false });
  b.register("hen", b.box("hen", [1.4, 1.8, 1.4], [-2.0, 0.9, 4], b.mat("#5a6a5a")));
  b.register("haiden", b.box("haiden", [0.5, 1.8, 1.8], [2.7, 0.9, 4], b.mat("#7a8088")));
  b.register("gaishi", b.box("gaishi", [0.3, 1.0, 0.3], [2.4, 0.5, 8], b.mat("#c8b898")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [-2.4, 0.95, 7.5], b.mat("#e0d8c0")));
  b.sign("hs-s", ["変電所", "高圧危険　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c8a020", fg: "#202020" });
  b.lamp("hs", [0, 3.1999999999999997, 3.5999999999999996], "#c0e0ff", 0.09, 6, true);
  b.lamp("hs", [0, 3.1999999999999997, 8.399999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hozen", [-1.8, 0, 9.6], { ...fig, cloth: "#404850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hozen2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
