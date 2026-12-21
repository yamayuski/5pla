import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の資料館に残る手動式電話交換室（x=-3〜3, z=0〜10）。交換台 board, プラグ plug, ヘッドセット headset, 通話記録 kiroku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4034");
  const wall = b.mat("#5a4c3c");
  const ceil = b.mat("#1e1810");
  b.room("kd", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070504"), { locked: true, interactive: false });
  b.register("board", b.box("board", [2.4, 1.0, 0.5], [-0.5, 0.5, 2.2], b.mat("#3a2c20")));
  b.register("plug", b.box("plug", [0.1, 0.1, 0.3], [0.6, 1.1, 2.1], b.mat("#c8b060")));
  b.register("headset", b.box("headset", [0.25, 0.15, 0.2], [2.3, 0.9, 4.5], b.mat("#202020")));
  b.register("kiroku", b.box("kiroku", [0.5, 0.05, 0.35], [-2.4, 0.9, 6.4], b.mat("#e8e0c8")));
  b.sign("kd-s", ["交換室", "通話中　残り　一回線"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2c241a", fg: "#fff0c8" });
  b.lamp("kd", [0, 2.5999999999999996, 3.0], "#ffd8a0", 0.09, 6, true);
  b.lamp("kd", [0, 2.5999999999999996, 7.0], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [1.6, 0, 8.0], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
