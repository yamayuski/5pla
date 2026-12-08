import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 講習室（x=-4〜4, z=0〜10）。受講机 desk-1〜6、モニター video-1〜3（奥壁）、時計 timer。
 * 入口 exit-door。人影 student（最後列）と instructor（教壇）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a84");
  const wall = b.mat("#e0e0da");
  const ceil = b.mat("#f0f0ea");
  const desk = b.mat("#b8a888");
  b.room("class", [0, 0, 5], 8, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6e74"), { locked: true, interactive: false });
  for (let i = 0; i < 6; i++) {
    b.register("desk-" + (i + 1), b.box("desk-" + (i + 1), [1.4, 0.75, 0.6], [-2 + (i % 3) * 2, 0.4, 3 + Math.floor(i / 3) * 2], desk));
  }
  b.sign("video-1", ["交通安全講習", "残り 48:00"], [2.4, 1.4], [0, 1.7, 9.95], 0, { bg: "#1a3a6a", fg: "#ffffff", glow: 0.8 });
  b.sign("video-2", ["交通安全講習", "残り 52:00"], [2.4, 1.4], [0, 1.7, 9.95], 0, { bg: "#1a3a6a", fg: "#ffffff", glow: 0.8 });
  b.sign("video-3", ["交通安全講習", "残り 99:99"], [2.4, 1.4], [0, 1.7, 9.95], 0, { bg: "#6a1a1a", fg: "#ffffff", glow: 0.9 });
  b.sign("rule", ["講習中は退室できません", "居眠り・私語は不可"], [1.2, 0.5], [-3.95, 1.7, 5], -Math.PI / 2, { bg: "#f4f0e0", fg: "#a02020" });
  b.lamp("cl", [0, 2.6, 3], "#f4f8ff", 0.6, 9, true);
  b.lamp("cl", [0, 2.6, 7], "#f4f8ff", 0.6, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("student", [2.0, 0, 7.2], { ...fig, cloth: "#506070" }, false).rotation.y = Math.PI;
  b.figure("instructor", [0, 0, 8.4], { ...fig, cloth: "#202020" }, false).rotation.y = Math.PI;
  return {};
};
