import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ゲームセンターのプリクラコーナー（x=-5〜5, z=0〜12）。プリクラ機 booth（register）、取り出し口 slot（register）、
 * クレーンゲーム crane（register）、メダル機 medal（register）、出口 exit-door。人影 girl は機械の陰、
 * extra はプリクラ機のカーテンの内側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a5a");
  const wall = b.mat("#2a1e3a");
  const ceil = b.mat("#1a1226");
  b.room("gcenter", [0, 0, 6.0], 10, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#aa2a8a"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [2.4, 2.4, 1.6], [0, 1.2, 8.5], b.mat("#ff8ac8")));
  b.register("slot", b.box("slot", [0.4, 0.2, 0.1], [1.4, 0.9, 7.65], b.mat("#202020")));
  b.register("crane", b.box("crane", [1.4, 2.0, 1.2], [-4.0, 1.0, 4], b.mat("#58c8e8")));
  b.register("medal", b.box("medal", [1.2, 1.5, 1.0], [4.2, 0.75, 5], b.mat("#e8c030")));
  b.sign("booth-t", ["プリ", "撮影中"], [1.0, 0.5], [0, 2.0, 7.66], Math.PI, { bg: "#ff4aa8", fg: "#fff", glow: 0.7 });
  b.lamp("gcenter", [-2, 2.8, 4], "#ff80ff", 0.35, 9, true);
  b.lamp("gcenter", [2, 2.8, 8], "#80c0ff", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("girl", [-4.0, 0, 6.0], { ...fig, cloth: "#c8a8d8", height: 0.9 }, false).rotation.y = -Math.PI / 2;
  b.figure("extra", [0, 0, 9.8], { ...fig, cloth: "#101010", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
