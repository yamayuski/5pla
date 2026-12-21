import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 場外車券売り場（x=-6〜6, z=0〜16）。巨大モニター monitor（register）、窓口 window-0〜2（register は window-a）、
 * 予想紙の台 stand、客席 seat-0〜3、出口 exit-door。人影 fan は客席、clerk は窓口の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#b8b8c0");
  const ceil = b.mat("#d0d0d8");
  b.room("hall", [0, 0, 8], 12, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [4.0, 2.0, 0.15], [0, 2.0, 15.9], b.mat("#0a0a10")));
  b.sign("monitor-text", ["最終レース", "出走　7　車　　発走　00:00"], [3.8, 1.8], [0, 2.0, 15.8], Math.PI, { bg: "#0a0a10", fg: "#e8e040", glow: 0.9 });
  b.register("window-a", b.box("window-a", [1.6, 1.0, 0.5], [-4.5, 0.5, 2.0], b.mat("#8a7a5a")));
  b.sign("window-label", ["車券 発売窓口", "本日 受付終了"], [1.2, 0.4], [-4.5, 1.5, 1.7], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  for (let i = 0; i < 4; i++) {
    b.box("seat-" + i, [1.6, 0.5, 0.6], [i % 2 === 0 ? -2.5 : 2.5, 0.25, 6 + Math.floor(i / 2) * 3], b.mat("#3a3a5a"));
  }
  b.register("stand", b.box("stand", [0.6, 1.1, 0.4], [4.8, 0.55, 3], b.mat("#8a8a90")));
  b.sign("stand-text", ["予想紙", "最終レース　全車　線"], [0.5, 0.4], [4.8, 1.3, 2.78], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("hall", [-3, 3.3, 5], "#fff4e0", 0.35, 10, true);
  b.lamp("hall", [3, 3.3, 11], "#fff4e0", 0.3, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fan", [2.5, 0, 9.4], { ...fig, cloth: "#4a4a40" }, false).rotation.y = Math.PI;
  b.figure("clerk", [-4.5, 0, 3.4], { ...fig, cloth: "#2a3a2a" }, false).rotation.y = Math.PI;
  return {};
};
