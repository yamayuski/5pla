import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ラジオ局のスタジオとサブ（x=-3〜3, z=0〜11）。マイク mic, ミキサー mixer, 葉書の束 hagaki, ON AIRランプ onair, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c48");
  const wall = b.mat("#585c6a");
  const ceil = b.mat("#20242e");
  b.room("sb3", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("mic", b.box("mic", [0.2, 0.6, 0.2], [-2.0, 1.0, 4], b.mat("#303030")));
  b.register("mixer", b.box("mixer", [1.2, 0.3, 0.6], [2.2, 0.95, 4], b.mat("#404048")));
  b.register("hagaki", b.box("hagaki", [0.4, 0.15, 0.3], [2.4, 0.95, 7.5], b.mat("#f0e8d0")));
  b.register("onair", b.box("onair", [0.6, 0.2, 0.1], [0, 2.2, 10.8], b.mat("#c02020")));
  b.sign("sb3-s", ["放送局", "ON AIR　生放送中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("sb3", [0, 2.5, 3.3], "#c8d8ff", 0.09, 6, true);
  b.lamp("sb3", [0, 2.5, 7.699999999999999], "#c8d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dj", [1.6, 0, 9.0], { ...fig, cloth: "#181820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dj2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
