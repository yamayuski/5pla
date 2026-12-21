import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貸倉庫の通路（x=-3〜3, z=0〜13）。シャッター shutter1, 管理簿 kanribo, 台車 daisha, 防犯カメラ camera1, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505458");
  const wall = b.mat("#686c70");
  const ceil = b.mat("#2a2c30");
  b.room("ks", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("shutter1", b.box("shutter1", [1.8, 2.2, 0.2], [-2.6, 1.1, 5], b.mat("#8a8a88")));
  b.register("kanribo", b.box("kanribo", [0.4, 0.05, 0.3], [2.4, 0.95, 3], b.mat("#d8d0b0")));
  b.register("daisha", b.box("daisha", [0.7, 0.8, 1.0], [2.3, 0.4, 7], b.mat("#404860")));
  b.register("camera1", b.box("camera1", [0.3, 0.3, 0.4], [2.7, 2.6, 10], b.mat("#202020")));
  b.sign("ks-s", ["貸倉庫", "三番　空き"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303840", fg: "#e8f0ff" });
  b.lamp("ks", [0, 2.8, 3.9], "#d0e0f0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 9.1], "#d0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("souko-hito", [-1.7, 0, 10.0], { ...fig, cloth: "#181820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("souko-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
