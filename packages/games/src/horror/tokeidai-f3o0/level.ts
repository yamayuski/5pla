import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 時計台の機械室（x=-2.5〜2.5, z=0〜10）。大歯車 gear（register）、振り子 pendulum（register）、
 * 鐘の綱 rope（register）、文字盤の裏 face-back、出口 exit-door。人影 keeper は歯車の陰、step は階段口。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5248");
  const wall = b.mat("#7a7268");
  const ceil = b.mat("#4a423a");
  b.room("tower", [0, 0, 5], 5, 10, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("gear", b.cylinder("gear", 0.3, 2.2, [1.2, 1.6, 6], b.mat("#8a7a40")));
  b.register("pendulum", b.box("pendulum", [0.15, 2.0, 0.15], [-1.2, 1.4, 6], b.mat("#8a6a30"), { collide: false }));
  b.register("rope", b.box("rope", [0.08, 2.4, 0.08], [0, 1.2, 9], b.mat("#c8b890"), { collide: false }));
  b.sign("face-back", ["12", "（裏返し）"], [1.4, 1.4], [0, 1.9, 9.95], Math.PI, { bg: "#e8e0c8", fg: "#222", glow: 0.3 });
  b.sign("rule", ["時計台　点検記録", "鐘は十二打まで"], [1.2, 0.5], [-2.45, 1.7, 4], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("tower", [0, 3.0, 3], "#ffe0a0", 0.35, 8, true);
  b.lamp("tower", [0, 3.0, 8], "#ffd890", 0.3, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keeper", [1.0, 0, 7.5], { ...fig, cloth: "#403830", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("step", [0, 0, 1.8], { ...fig, cloth: "#101010", longHair: true }, false);
  return {};
};
