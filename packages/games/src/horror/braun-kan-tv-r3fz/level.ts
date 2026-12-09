import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 居間（x=-5〜5, z=0〜12）。ブラウン管テレビ tv（register）、チャンネルつまみ knob（register）、ちゃぶ台、
 * 座布団 zabuton（register）、出口 exit-door。人影 behind は座布団の後ろ、tall は廊下側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a64");
  const wall = b.mat("#d8cca8");
  const ceil = b.mat("#c8bc98");
  b.room("living", [0, 0, 6.0], 10, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("tv", b.box("tv", [0.9, 0.7, 0.7], [0, 0.95, 11.2], b.mat("#2a2a2e")));
  b.box("tv-stand", [1.2, 0.6, 0.8], [0, 0.3, 11.2], b.mat("#6a4a2a"));
  b.sign("tv-screen", ["砂　嵐", "ザザザ"], [0.7, 0.5], [0, 0.98, 10.84], Math.PI, { bg: "#808080", fg: "#404040", glow: 1.0 });
  b.register("knob", b.cylinder("knob", 0.1, 0.1, [0.5, 0.75, 10.86], b.mat("#c8c8c0")));
  b.box("chabudai", [1.2, 0.35, 1.2], [0, 0.18, 6.5], b.mat("#8a6a3a"));
  b.register("zabuton", b.box("zabuton", [0.7, 0.08, 0.7], [0, 0.04, 4.6], b.mat("#8a2a4a")));
  b.sign("calendar", ["停電のお知らせ", "午後九時〜"], [0.9, 0.5], [-4.95, 1.6, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("living", [0, 2.5, 4], "#ffe0a0", 0.25, 8, true);
  b.lamp("living", [0, 2.5, 8], "#ffd890", 0.2, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("behind", [0, 0, 3.4], { ...fig, cloth: "#202028" }, false).rotation.y = 0;
  b.figure("tall", [-4.2, 0, 8], { ...fig, cloth: "#101014", height: 1.25 }, false).rotation.y = Math.PI / 2;
  return {};
};
