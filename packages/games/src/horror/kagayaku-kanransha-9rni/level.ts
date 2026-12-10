import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観覧車の運転室（x=-2.5〜2.5, z=0〜10）。運転レバー lever3, ゴンドラ表示 gondola, 監視モニター cam3, マイク mic2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#483058");
  const wall = b.mat("#78508c");
  const ceil = b.mat("#583c68");
  b.room("kk2", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201030"), { locked: true, interactive: false });
  b.register("lever3", b.box("lever3", [0.15, 0.8, 0.15], [-2.0, 0.8, 4], b.mat("#c82020")));
  b.register("gondola", b.box("gondola", [1.2, 0.6, 0.05], [2.45, 1.7, 5], b.mat("#f0e0a0")));
  b.register("cam3", b.box("cam3", [0.9, 0.6, 0.1], [-2.45, 1.5, 7], b.mat("#102030")));
  b.register("mic2", b.cylinder("mic2", 0.06, 0.3, [1.8, 1.1, 7.5], b.mat("#202020")));
  b.sign("kk2-s", ["本日の運転は　終了", "最終ゴンドラ　点検中"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#f0c020", fg: "#501060" });
  b.lamp("kk2", [0, 2.4, 3], "#f8d8f8", 0.12, 5, true);
  b.lamp("kk2", [0, 2.4, 7], "#f0d0f0", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jouki", [2.0, 0, 8.5], { ...fig, cloth: "#281838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kankyaku", [0, 0, 9.2], { ...fig, cloth: "#0c0414", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
