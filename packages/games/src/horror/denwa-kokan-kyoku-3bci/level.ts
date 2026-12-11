import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 電話交換局の交換室（x=-3〜3, z=0〜10）。交換台 kokandai、ジャック盤 jack6、通話記録簿 tsuwa、ヘッドセット headset、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3830");
  const wall = b.mat("#58504a");
  const ceil = b.mat("#2c2822");
  b.room("tk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100c"), { locked: true, interactive: false });
  b.register("kokandai", b.box("kokandai", [2.4, 1.0, 0.8], [0, 0.5, 4], b.mat("#504030")));
  b.register("jack6", b.box("jack6", [1.8, 1.0, 0.15], [0, 1.6, 4.4], b.mat("#282018")));
  b.register("tsuwa", b.box("tsuwa", [0.5, 0.05, 0.4], [-2.4, 0.9, 7], b.mat("#e0d8c0")));
  b.register("headset", b.box("headset", [0.3, 0.1, 0.3], [1.2, 1.02, 3.7], b.mat("#202020")));
  b.sign("tk-s", ["夜間交換", "ただ今の通話　1"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#403828", fg: "#f0d8a0" });
  b.lamp("tk", [0, 2.6, 3], "#e0c890", 0.1, 5, true);
  b.lamp("tk", [0, 2.6, 7], "#d8c088", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kokanshu", [-2.2, 0, 8.3], { ...fig, cloth: "#303028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kokanshu2", [0, 0, 9.2], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
