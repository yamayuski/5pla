import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後のレンタルビデオ店（x=-3〜3, z=0〜11）。返却ポスト post, 陳列棚 tana, テレビ tv, カウンター counter, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a5a");
  const wall = b.mat("#4a4a6a");
  const ceil = b.mat("#1a1a2a");
  b.room("vr", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040408"), { locked: true, interactive: false });
  b.register("post", b.box("post", [0.6, 1.0, 0.5], [-2.5, 0.5, 2.5], b.mat("#303060")));
  b.register("tana", b.box("tana", [1.8, 1.8, 0.5], [2.3, 0.9, 4.5], b.mat("#2a2a40")));
  b.register("tv", b.box("tv", [0.9, 0.7, 0.5], [-2.2, 0.9, 7], b.mat("#181820")));
  b.register("counter", b.box("counter", [1.8, 1.0, 0.7], [2.0, 0.5, 9], b.mat("#404058")));
  b.sign("vr-s", ["店内", "閉店しました　返却は　ポストへ"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303058", fg: "#c0c8ff" });
  b.lamp("vr", [0, 2.5999999999999996, 3.3], "#a0a8ff", 0.09, 6, true);
  b.lamp("vr", [0, 2.5999999999999996, 7.699999999999999], "#a0a8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("vr-hito", [0.0, 0, 9.8], { ...fig, cloth: "#08080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("vr-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
