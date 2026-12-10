import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の理科準備室（x=-3〜3, z=0〜10）。標本棚 jars、人体模型 model、顕微鏡 scope、黒板 chalk、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485048");
  const wall = b.mat("#b0b8a0");
  const ceil = b.mat("#c0c8b0");
  b.room("rk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303830"), { locked: true, interactive: false });
  b.register("jars", b.box("jars", [1.4, 1.8, 0.5], [-2.6, 0.9, 4], b.mat("#6a7a60")));
  b.register("model", b.box("model", [0.6, 1.7, 0.4], [2.5, 0.9, 6], b.mat("#e0b8a0")));
  b.register("scope", b.box("scope", [0.3, 0.5, 0.3], [2.5, 0.95, 8.5], b.mat("#303838")));
  b.register("chalk", b.box("chalk", [1.6, 0.9, 0.05], [0, 1.5, 9.9], b.mat("#183828")));
  b.sign("rika-s", ["標本　整理表", "のこり　ひとつ"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#101810", fg: "#d8f0c8" });
  b.lamp("rk", [0, 2.6, 3.5], "#e0f0d0", 0.22, 7, true);
  b.lamp("rk", [0, 2.6, 7.5], "#d0e8c0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kobone", [2.5, 0, 7], { ...fig, cloth: "#e8e0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sensei2", [0, 0, 9.4], { ...fig, cloth: "#383838", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
