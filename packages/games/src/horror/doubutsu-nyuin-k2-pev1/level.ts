import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 入院室（x=-2.5〜2.5, z=0〜9）。ケージの列 cage, カルテ karte, 診察台 shinsatsu, 薬品庫 yakuhin, 受付への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c8");
  const wall = b.mat("#d0d8d8");
  const ceil = b.mat("#708080");
  b.room("db", [0, 0, 4.5], 5, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030404"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [2.0, 0.8, 0.6], [-1.5, 0.4, 3.0], b.mat("#a0a8a8")));
  b.register("karte", b.box("karte", [0.5, 0.1, 0.4], [2.0, 0.9, 4.5], b.mat("#e0e0d0")));
  b.register("shinsatsu", b.box("shinsatsu", [1.0, 0.9, 0.6], [0.0, 0.45, 6.0], b.mat("#c0c8c8")));
  b.register("yakuhin", b.box("yakuhin", [0.8, 1.6, 0.4], [-2.1, 0.8, 7.8], b.mat("#608080")));
  b.sign("db-s", ["入院室", "入院中　面会は　日中のみ"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#307070", fg: "#f0ffff" });
  b.lamp("db", [0, 2.5999999999999996, 2.6999999999999997], "#e0f8f8", 0.09, 6, true);
  b.lamp("db", [0, 2.5999999999999996, 6.3], "#e0f8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("db-hito", [0.0, 0, 7.6], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("db-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
