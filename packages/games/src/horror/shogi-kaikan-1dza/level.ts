import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 対局室（x=-5〜5, z=0〜12）。将棋盤 ban（register、中央）、対局時計 clock（register）、座布団 zabuton-a/b、
 * 床の間の掛け軸 scroll、出口 exit-door。人影 rival は盤の向こう、kibitz は壁際の観戦席。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b68a");
  const wall = b.mat("#d8cfb4");
  const ceil = b.mat("#e4dcc6");
  b.room("taikyoku", [0, 0, 6], 10, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("ban", b.box("ban", [0.9, 0.25, 0.9], [0, 0.13, 7], b.mat("#d8a850")));
  b.register("clock", b.box("clock", [0.4, 0.14, 0.2], [0.9, 0.07, 7], b.mat("#1a1a1a")));
  b.sign("clock-face", ["持ち時間", "残り 05:00"], [0.4, 0.2], [0.9, 0.3, 6.88], Math.PI, { bg: "#101010", fg: "#ff5030", glow: 0.7 });
  b.box("zabuton-a", [0.7, 0.08, 0.7], [0, 0.04, 5.5], b.mat("#6a2a4a"));
  b.box("zabuton-b", [0.7, 0.08, 0.7], [0, 0.04, 8.5], b.mat("#6a2a4a"));
  b.sign("scroll", ["　　　　", "　無　　"], [0.6, 1.4], [0, 1.8, 11.94], Math.PI, { bg: "#e8dcc0", fg: "#222" });
  b.sign("rule", ["対局中は私語厳禁"], [1.2, 0.3], [-4.95, 1.8, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("taikyoku", [0, 2.9, 5], "#ffe8b0", 0.45, 9, true);
  b.lamp("taikyoku", [0, 2.9, 10], "#ffe8b0", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rival", [0, 0, 8.6], { ...fig, cloth: "#3a3a48", height: 0.9 }, false).rotation.y = Math.PI;
  b.figure("kibitz", [-4.2, 0, 9], { ...fig, cloth: "#1a1a1a" }, false).rotation.y = Math.PI / 2;
  return {};
};
