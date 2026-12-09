import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 冬の海の家（x=-5〜5, z=0〜13）。メニュー板 menu（register）、冷蔵ケース cooler（register）、
 * かき氷機 shaver（register）、シャワー室 shower（register）、出口 exit-door。人影 swimmer は床の隙間、
 * voice は店奥の暗がり。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c898");
  const wall = b.mat("#8aa0a0");
  const ceil = b.mat("#6a8080");
  b.room("umi", [0, 0, 6.5], 10, 13, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a5a7a"), { locked: true, interactive: false });
  b.register("menu", b.box("menu", [2.4, 1.0, 0.08], [0, 2.0, 12.9], b.mat("#e8e0c8")));
  b.sign("menu-text", ["かき氷　300", "焼きそば　500", "ラムネ　150"], [2.2, 0.9], [0, 2.0, 12.84], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.register("cooler", b.box("cooler", [1.6, 1.0, 0.8], [-4.0, 0.5, 8], b.mat("#d0e4ec")));
  b.register("shaver", b.box("shaver", [0.6, 1.0, 0.6], [3.8, 0.9, 6], b.mat("#c02030")));
  b.register("shower", b.box("shower", [1.2, 2.0, 1.2], [4.2, 1.0, 10.5], b.mat("#6a8aa8")));
  b.box("counter", [5, 1.0, 0.7], [0, 0.5, 11], b.mat("#8a6a3a"));
  b.lamp("umi", [-2, 2.5, 4], "#d8e8ff", 0.3, 8, true);
  b.lamp("umi", [2, 2.5, 9], "#c8dcf0", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("swimmer", [-1.5, 0, 6], { ...fig, skin: "#a8b8b0", cloth: "#2a4a6a", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("voice", [0, 0, 12.2], { ...fig, cloth: "#10161c", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
