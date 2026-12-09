import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 教習所の構内コース（x=-6〜6, z=0〜16）。教習車 car（register）、コーン cone-a / cone-b（register）、
 * 指示塔 tower（register）、踏切の模擬 gate（register）、出口 exit-door（ゲート）。人影 instructor は教習車の助手席側、
 * pupil はコースの奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a5e");
  const wall = b.mat("#1a1c22");
  const ceil = b.mat("#06080e");
  b.room("course", [0, 0, 8.0], 12, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#c0c020"), { locked: true, interactive: false });
  b.register("car", b.box("car", [1.8, 1.3, 4.0], [-2.5, 0.65, 5], b.mat("#e8e8e8")));
  b.register("cone-a", b.cylinder("cone-a", 0.2, 0.6, [2.0, 0.3, 7], b.mat("#e86020")));
  b.register("cone-b", b.cylinder("cone-b", 0.2, 0.6, [2.0, 0.3, 11], b.mat("#e86020")));
  b.register("tower", b.box("tower", [0.5, 3.0, 0.5], [4.5, 1.5, 4], b.mat("#6a6a72")));
  b.register("gate", b.box("gate", [3.0, 0.1, 0.1], [0, 1.0, 14], b.mat("#d02020")));
  b.sign("course-sign", ["次の指示を", "待て"], [1.0, 0.5], [4.5, 2.2, 3.7], Math.PI, { bg: "#202020", fg: "#f0f040", glow: 0.6 });
  b.lamp("course", [-2.5, 3.0, 5], "#ffe8b0", 0.3, 9, true);
  b.lamp("course", [2.5, 3.0, 12], "#e0e8ff", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("instructor", [-1.4, 0, 4.2], { ...fig, cloth: "#203040", height: 1.05 }, false).rotation.y = -Math.PI / 2;
  b.figure("pupil", [0, 0, 15.2], { ...fig, cloth: "#a0a0a8", height: 1.0 }, false).rotation.y = Math.PI;
  return {};
};
