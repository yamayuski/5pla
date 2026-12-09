import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 寄席（x=-5〜5, z=0〜16）。楽屋 dressing（z=0〜5）と高座 stage（z=11〜16）、客席 seat-0〜5。
 * 出番の太鼓 drum（register）、めくり（出演者名札）megri（register）、座布団 zabuton（register）、出口 exit-door。
 * 人影 rakugoka は高座、audience は客席。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a2a2a");
  const wall = b.mat("#3a2a24");
  const ceil = b.mat("#1e1612");
  b.room("yose", [0, 0, 8], 10, 16, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("drum", b.cylinder("drum", 0.5, 0.6, [-3.4, 0.5, 2.5], b.mat("#8a2a2a")));
  b.register("megri", b.box("megri", [0.6, 1.0, 0.08], [3.9, 1.2, 3], b.mat("#f4f0d8")));
  b.sign("megri-text", ["本日の出演", "トリ　　（　　）"], [0.5, 0.8], [3.84, 1.2, 3], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.box("stage", [8, 0.5, 4.4], [0, 0.25, 13.6], b.mat("#6a4a2a"));
  b.register("zabuton", b.box("zabuton", [0.8, 0.1, 0.8], [0, 0.55, 13], b.mat("#8a2a4a")));
  for (let i = 0; i < 6; i++) {
    b.box("seat-" + i, [1.4, 0.45, 0.6], [i % 2 === 0 ? -2.5 : 2.5, 0.23, 6 + Math.floor(i / 2) * 1.6], b.mat("#4a2a3a"));
  }
  b.lamp("yose", [0, 3.4, 4], "#ffd890", 0.3, 9, true);
  b.lamp("yose", [0, 3.4, 12], "#fff0c0", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rakugoka", [0, 0.5, 13.4], { ...fig, cloth: "#2a2a5a", height: 0.9 }, false).rotation.y = Math.PI;
  b.figure("audience", [2.5, 0, 7.6], { ...fig, cloth: "#3a3a3a" }, false).rotation.y = Math.PI;
  return {};
};
