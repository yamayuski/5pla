import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下の配電トンネル（x=-2〜2, z=0〜15）。ブレーカー盤 breaker、ケーブルの束 cable、換気口 vent、点検日誌 log2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383830");
  const wall = b.mat("#585850");
  const ceil = b.mat("#404038");
  b.room("hdl", [0, 0, 7.5], 4, 15, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202018"), { locked: true, interactive: false });
  b.register("breaker", b.box("breaker", [0.7, 1.2, 0.3], [-1.85, 1.2, 3], b.mat("#586058")));
  b.register("cable", b.box("cable", [0.3, 0.3, 4.0], [1.8, 0.2, 7], b.mat("#181818")));
  b.register("vent", b.box("vent", [0.8, 0.6, 0.1], [0, 2.1, 14.9], b.mat("#383838")));
  b.register("log2", b.box("log2", [0.4, 0.05, 0.3], [-1.8, 1.0, 10], b.mat("#e0d8c0")));
  b.sign("hd-s", ["高圧注意", "立入禁止"], [0.8, 0.4], [0, 2.2, 14.8], Math.PI, { bg: "#d0a020", fg: "#101010" });
  b.lamp("hdl", [0, 2.4, 4], "#d0e0b0", 0.18, 6, true);
  b.lamp("hdl", [0, 2.4, 10], "#c8d8a8", 0.16, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin", [1.4, 0, 9], { ...fig, cloth: "#383c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanden", [0, 0, 14.0], { ...fig, cloth: "#101410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
