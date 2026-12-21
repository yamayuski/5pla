import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 見学用の坑道（x=-1.5〜1.5, z=0〜16）。点呼札 tenko, トロッコ torokko, 安全灯 anzen, 支保工 shihoko, 坑口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a38");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#1a1a18");
  b.room("kz", [0, 0, 8.0], 3, 16, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("tenko", b.box("tenko", [0.8, 0.8, 0.1], [-1.4, 1.4, 3], b.mat("#806030")));
  b.register("torokko", b.box("torokko", [1.0, 0.7, 1.4], [0.8, 0.35, 6], b.mat("#505058")));
  b.register("anzen", b.box("anzen", [0.3, 0.4, 0.3], [-1.2, 1.2, 9], b.mat("#c0a040")));
  b.register("shihoko", b.box("shihoko", [0.3, 2.4, 0.3], [1.2, 1.2, 12], b.mat("#5a4020")));
  b.sign("kz-s", ["坑道", "入坑者は　名札を　裏返すこと"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#403018", fg: "#ffe0a0" });
  b.lamp("kz", [0, 2.4, 4.8], "#ffd890", 0.09, 6, true);
  b.lamp("kz", [0, 2.4, 11.2], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kz-hito", [0.0, 0, 14.6], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kz-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
