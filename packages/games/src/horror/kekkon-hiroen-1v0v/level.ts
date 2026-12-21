import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 式場の新婦控室（x=-2.5〜2.5, z=0〜10）。ドレス dress、鏡台 kyodai、席次表 sekiji、ブーケ bouquet、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a8a0");
  const wall = b.mat("#d8ccc4");
  const ceil = b.mat("#c8bcb4");
  b.room("kk", [0, 0, 5.0], 5, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#584840"), { locked: true, interactive: false });
  b.register("dress", b.cylinder("dress", 0.4, 1.7, [-1.8, 0.85, 5], b.mat("#f4f0ea")));
  b.register("kyodai", b.box("kyodai", [1.2, 1.4, 0.2], [0, 0.9, 9.5], b.mat("#c8c0b8")));
  b.register("sekiji", b.box("sekiji", [0.5, 0.04, 0.4], [1.8, 0.9, 4], b.mat("#f0e8e0")));
  b.register("bouquet", b.cylinder("bouquet", 0.15, 0.3, [1.9, 1.0, 6.5], b.mat("#c08098")));
  b.sign("kh2-s", ["控室", "ご新婦様"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#f8ecea", fg: "#a06070" });
  b.lamp("kk", [0, 2.5, 3], "#f4e4d8", 0.1, 5, true);
  b.lamp("kk", [0, 2.5, 7], "#f0e0d4", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinpu", [1.9, 0, 8.6], { ...fig, cloth: "#e8e4e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinpu2", [0, 0, 9.0], { ...fig, cloth: "#f0ecea", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
