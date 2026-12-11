import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** フェリーの車両甲板詰所（x=-3〜3, z=0〜11）。乗船記録 jousen、車両の配置図 haichi、船内電話 sendenwa、甲板のハッチ hatch、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c40");
  const wall = b.mat("#505860");
  const ceil = b.mat("#2c3034");
  b.room("fs", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101214"), { locked: true, interactive: false });
  b.register("jousen", b.box("jousen", [0.5, 0.05, 0.4], [0.5, 0.9, 3.5], b.mat("#e0d8c0")));
  b.register("haichi", b.box("haichi", [1.0, 0.8, 0.05], [-2.95, 1.6, 5], b.mat("#d8d0b8")));
  b.register("sendenwa", b.box("sendenwa", [0.3, 0.4, 0.2], [2.9, 1.3, 6.5], b.mat("#c04020")));
  b.register("hatch", b.box("hatch", [2.0, 2.0, 0.1], [0, 1.0, 10.8], b.mat("#484c50")));
  b.sign("fs-s", ["車両甲板　火気厳禁", "エンジン停止"], [0.9, 0.5], [0, 2.2, 10.9], Math.PI, { bg: "#d8b020", fg: "#101010" });
  b.lamp("fs", [0, 2.4, 4], "#d8e0e0", 0.1, 6, true);
  b.lamp("fs", [0, 2.4, 8], "#d0d8d8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untensha", [2.2, 0, 9], { ...fig, cloth: "#202428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untensha2", [0, 0, 10.0], { ...fig, cloth: "#0c0e10", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
