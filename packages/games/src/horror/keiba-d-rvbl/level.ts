import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競輪場のバンクとスタンド通路（x=-3〜3, z=0〜12）。ゴール板 goal, 放送スピーカー speaker, 発走機 start, 車券売場 baken, スタンドの扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#14140e");
  b.room("kb", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("goal", b.box("goal", [0.2, 2.2, 0.6], [-2.6, 1.1, 3.2], b.mat("#e0e0e0")));
  b.register("speaker", b.box("speaker", [0.5, 0.5, 0.4], [2.4, 3.0, 5.0], b.mat("#404040")));
  b.register("start", b.box("start", [1.2, 0.8, 0.6], [-1.8, 0.4, 7.6], b.mat("#a08040")));
  b.register("baken", b.box("baken", [0.9, 1.4, 0.5], [2.4, 0.7, 9.4], b.mat("#6a8a6a")));
  b.sign("kb-s", ["バンク", "車券の払い戻しは　当日限り"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#14140e", fg: "#f0f0c0" });
  b.lamp("kb", [0, 3.8, 3.5999999999999996], "#f0f0c0", 0.09, 6, true);
  b.lamp("kb", [0, 3.8, 8.399999999999999], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#030300", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
