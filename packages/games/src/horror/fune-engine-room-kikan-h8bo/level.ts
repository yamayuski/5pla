import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨物船の機関室（x=-3〜3, z=0〜14）。主機関 engineM、圧力計 atsuryoku、工具箱 kogubako、機関日誌 nisshi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4e4a");
  const wall = b.mat("#686c66");
  const ceil = b.mat("#2a2c28");
  b.room("fe", [0, 0, 7.0], 6, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080a"), { locked: true, interactive: false });
  b.register("engineM", b.box("engineM", [2.0, 2.0, 3.0], [-1.6, 1.0, 5], b.mat("#506850")));
  b.register("atsuryoku", b.box("atsuryoku", [0.4, 0.4, 0.1], [2.9, 1.6, 4], b.mat("#c0c0b0")));
  b.register("kogubako", b.box("kogubako", [0.7, 0.5, 0.5], [2.4, 0.25, 8], b.mat("#a02020")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [2.5, 0.95, 10.5], b.mat("#e0d8b8")));
  b.sign("fe-s", ["機関室", "当直中　立入制限"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c08020", fg: "#202020" });
  b.lamp("fe", [0, 3.8, 4.2], "#ffd890", 0.09, 6, true);
  b.lamp("fe", [0, 3.8, 9.799999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kikanshi", [-1.8, 0, 11.4], { ...fig, cloth: "#807040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kikanshi2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
