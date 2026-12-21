import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜ラジオの小さなスタジオ（x=-2.5〜2.5, z=0〜9）。マイク mic, ハガキ hagaki, ミキサー mixer, ON AIRランプ onair, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#4a4a52");
  const ceil = b.mat("#18181c");
  b.room("nr", [0, 0, 4.5], 5, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("mic", b.box("mic", [0.15, 0.4, 0.15], [0, 0.9, 3], b.mat("#202024")));
  b.register("hagaki", b.box("hagaki", [0.3, 0.02, 0.2], [0.8, 0.85, 3], b.mat("#f0f0e0")));
  b.register("mixer", b.box("mixer", [1.4, 0.2, 0.5], [-1.4, 0.9, 3], b.mat("#303038")));
  b.register("onair", b.box("onair", [0.5, 0.2, 0.1], [0, 2.2, 8.8], b.mat("#d02020")));
  b.sign("nr-s", ["スタジオ", "ON AIR　（あと　五分）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2a2a30", fg: "#ff8060" });
  b.lamp("nr", [0, 2.4, 2.6999999999999997], "#ff9060", 0.09, 6, true);
  b.lamp("nr", [0, 2.4, 6.3], "#ff9060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nr-hito", [-1.5, 0, 6.5], { ...fig, cloth: "#0c0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nr-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
