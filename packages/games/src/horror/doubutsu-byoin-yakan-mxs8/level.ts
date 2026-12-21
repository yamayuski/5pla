import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物病院の入院室（x=-3〜3, z=0〜12）。ケージ cage, 診察台 shinsatsu, 薬品棚 kusuri3, カルテ karte3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d0");
  const wall = b.mat("#f0f4f0");
  const ceil = b.mat("#a8b0a8");
  b.room("db", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c201c"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [0.6, 1.6, 2.0], [-2.7, 0.8, 4], b.mat("#a0a8a8")));
  b.register("shinsatsu", b.box("shinsatsu", [1.2, 0.9, 0.8], [1.0, 0.45, 10.5], b.mat("#c8d0d0")));
  b.register("kusuri3", b.box("kusuri3", [0.4, 1.6, 1.0], [2.8, 0.8, 5], b.mat("#b0b8b0")));
  b.register("karte3", b.box("karte3", [0.4, 0.05, 0.3], [2.4, 0.95, 8], b.mat("#f0f0e0")));
  b.sign("db-s", ["入院室", "夜間当直　一名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a8a6a", fg: "#ffffff" });
  b.lamp("db", [0, 2.5999999999999996, 3.5999999999999996], "#f0fff8", 0.09, 6, true);
  b.lamp("db", [0, 2.5999999999999996, 8.399999999999999], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinsatsu-i", [-1.0, 0, 9.0], { ...fig, cloth: "#c8c8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinsatsu-i2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
