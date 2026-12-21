import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の大部屋（x=-4〜4, z=0〜13）。布団 futon、点呼表 tenko、押入れ oshiire、窓の障子 shoji2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a34");
  const wall = b.mat("#d0c0a0");
  const ceil = b.mat("#a89878");
  b.room("sh", [0, 0, 6.5], 8, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#483018"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.0, 0.25, 2.0], [-3.0, 0.13, 4], b.mat("#e8e0d8")));
  b.register("tenko", b.box("tenko", [0.6, 0.4, 0.05], [3.95, 1.4, 5], b.mat("#f0e8d0")));
  b.register("oshiire", b.box("oshiire", [1.6, 2.0, 0.5], [0, 1.0, 12.7], b.mat("#c8b890")));
  b.register("shoji2", b.box("shoji2", [0.05, 1.6, 2.0], [3.95, 1.1, 8.5], b.mat("#ece4d0")));
  b.sign("sg2-s", ["三年二組", "班長　点呼"], [0.8, 0.4], [0, 2.1, 12.4], Math.PI, { bg: "#102030", fg: "#fff0d0" });
  b.lamp("sh", [0, 2.4, 4], "#ffe0b0", 0.12, 8, true);
  b.lamp("sh", [0, 2.4, 10], "#ffd8a8", 0.1, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanchou", [-2.8, 0, 9], { ...fig, cloth: "#303848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ichi", [0, 0, 11.8], { ...fig, cloth: "#d8d0c8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
