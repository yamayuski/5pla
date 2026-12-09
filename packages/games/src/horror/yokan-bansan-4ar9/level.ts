import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 晩餐室（x=-5〜5, z=0〜18）。長テーブル table（register）、燭台 candle-a/b（register）、
 * 振り子時計 clock（register）、肖像画 portrait（sign）、出口 exit-door。人影 master は主人席、maid は壁際。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2a1a");
  const wall = b.mat("#6a2a2a");
  const ceil = b.mat("#2a1a14");
  b.room("dining", [0, 0, 9], 10, 18, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a2a1a"), { locked: true, interactive: false });
  b.register("table", b.box("table", [1.8, 0.78, 12], [0, 0.39, 10], b.mat("#5a3a22")));
  b.register("candle-a", b.cylinder("candle-a", 0.5, 0.08, [0, 1.05, 6], b.mat("#e8e0c0")));
  b.register("candle-b", b.cylinder("candle-b", 0.5, 0.08, [0, 1.05, 12], b.mat("#e8e0c0")));
  b.register("clock", b.box("clock", [0.6, 2.0, 0.4], [4.6, 1.0, 8], b.mat("#3a2210")));
  b.sign("portrait", ["当主", "（肖像）"], [1.4, 1.8], [0, 2.4, 17.94], Math.PI, { bg: "#3a2a2a", fg: "#c8b080" });
  b.sign("menu", ["本日の晩餐", "ご着席は 十二名様"], [1.2, 0.5], [-4.95, 1.9, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("dining", [0, 4.0, 5], "#ffd090", 0.4, 10, true);
  b.lamp("dining", [0, 4.0, 11], "#ffd090", 0.35, 10, true);
  b.lamp("dining", [0, 4.0, 16], "#ffd090", 0.3, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("master", [0, 0, 16.4], { ...fig, cloth: "#1a1a22", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("maid", [-4.2, 0, 11], { ...fig, cloth: "#f0f0f0" }, false).rotation.y = Math.PI / 2;
  return {};
};
