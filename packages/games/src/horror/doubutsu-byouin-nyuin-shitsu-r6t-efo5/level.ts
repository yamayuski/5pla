import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の動物病院の入院室（x=-3〜3, z=0〜11）。ケージ cage, 体重計 hakari, 診察台 shinsatsu, カルテ karte, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#b0b8b0");
  b.room("db", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [2.4, 1.6, 0.6], [-2.4, 0.8, 4], b.mat("#a0a8b0")));
  b.register("hakari", b.box("hakari", [0.5, 0.1, 0.5], [2.2, 0.1, 3], b.mat("#d0d0d0")));
  b.register("shinsatsu", b.box("shinsatsu", [1.0, 0.9, 0.7], [1.8, 0.45, 7], b.mat("#d8d8d8")));
  b.register("karte", b.box("karte", [0.4, 0.05, 0.3], [2.9, 1.2, 9.5], b.mat("#f0e8d0")));
  b.sign("db-s", ["入院室", "入院中　十二頭"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#98a098", fg: "#f8fff8" });
  b.lamp("db", [0, 2.5, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("db", [0, 2.5, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("db-hito", [-1.8, 0, 8.4], { ...fig, cloth: "#10140e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("db-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
