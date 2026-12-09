import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 将棋の対局室（畳の和室、x=-4〜4, z=0〜12）。中央に盤 board、記録机 clerk-desk、対局者 opponent が盤の向こう。
 * 時計 clock、掛け軸 scroll、障子 shoji（扉 door-shoji）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tatami = b.mat("#a8a468");
  const wall = b.mat("#d0c8a8");
  const ceil = b.mat("#b8ac88");
  const wood = b.mat("#6a4a2a");
  b.room("room", [0, 0, 6], 8, 12, 2.6, { floor: tatami, wall, ceiling: ceil }, []);
  const bd = b.box("board", [1.0, 0.18, 1.1], [0, 0.09, 6.4], b.mat("#d8b068"));
  b.register("board", bd);
  b.box("clerk-desk", [1.4, 0.4, 0.6], [2.2, 0.2, 5], wood);
  b.box("cushion-a", [0.6, 0.08, 0.6], [0, 0.04, 5.2], b.mat("#6a2a4a"), { collide: false });
  b.box("cushion-b", [0.6, 0.08, 0.6], [0, 0.04, 7.6], b.mat("#6a2a4a"), { collide: false });
  b.door("door-shoji", [-0.45, 0, 0.1], 0.9, 1.9, 0, b.mat("#e8e0c8"), { locked: false, interactive: false });

  b.sign("clock", ["持ち時間　０分", "秒読み　三十秒"], [0.8, 0.4], [3.95, 1.4, 5], -Math.PI / 2, { bg: "#101010", fg: "#ff5a3c", glow: 0.6 });
  b.sign("scroll", ["勝負"], [0.5, 1.2], [0, 1.5, 11.95], Math.PI, { bg: "#e8e0c0", fg: "#222" });
  b.sign("record", ["棋譜用紙", "三十七手目まで"], [0.6, 0.4], [-3.95, 1.4, 4], Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });

  b.lamp("room", [-2, 2.4, 4], "#ffe8c0", 0.4, 8, true);
  b.lamp("room", [2, 2.4, 8], "#ffe8c0", 0.4, 8, true);
  b.lamp("room", [0, 2.4, 6], "#ffe8c0", 0.3, 5, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#080808", eyes: "#000000", height: 1.0 };
  const o = b.figure("opponent", [0, 0, 8.4], { ...fig }, true);
  o.rotation.y = Math.PI;
  return {};
};
