import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 卓球場（x=-6〜6, z=0〜16）。卓球台 table-0〜2（中央の台は register の table-a）、スコアボード score（sign）、
 * 受付カウンター desk（register）、出口 exit-door。人影 opponent は台の向こう、referee は審判席。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a5a3a");
  const wall = b.mat("#c8d0c0");
  const ceil = b.mat("#e0e6dc");
  b.room("hall", [0, 0, 8], 12, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("table-a", b.box("table-a", [1.5, 0.76, 2.7], [0, 0.38, 8], b.mat("#1a4a8a")));
  b.box("net", [1.6, 0.15, 0.02], [0, 0.84, 8], b.mat("#e8e8e8"));
  b.box("table-1", [1.5, 0.76, 2.7], [-3.8, 0.38, 8], b.mat("#1a4a8a"));
  b.box("table-2", [1.5, 0.76, 2.7], [3.8, 0.38, 8], b.mat("#1a4a8a"));
  b.sign("score", ["０ － ０", "サーブ　あなた"], [1.6, 0.7], [0, 2.2, 15.94], Math.PI, { bg: "#101010", fg: "#ff6040", glow: 0.9 });
  b.register("desk", b.box("desk", [2.0, 1.0, 0.6], [-4.5, 0.5, 1.5], b.mat("#8a7a5a")));
  b.sign("rule", ["利用料　一時間", "ラケット貸出 無料"], [1.4, 0.5], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("hall", [0, 3.3, 6], "#f4f8ff", 0.5, 10, true);
  b.lamp("hall", [0, 3.3, 12], "#f4f8ff", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("opponent", [0, 0, 10.2], { ...fig, cloth: "#f0f0f0" }, false).rotation.y = Math.PI;
  b.figure("referee", [4.8, 0, 12], { ...fig, cloth: "#202028", height: 1.1 }, false).rotation.y = -Math.PI / 2;
  return {};
};
