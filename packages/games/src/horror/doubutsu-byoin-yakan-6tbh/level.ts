import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物病院の入院室（x=-3〜3, z=0〜11）。ケージ cage, 診察台 shinsatsu, 薬品棚 yakuhin, カルテ karte, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c0");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#a0a8a0");
  b.room("db", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2220"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [1.8, 1.2, 0.6], [-2.2, 0.6, 4], b.mat("#a0a8b0")));
  b.register("shinsatsu", b.box("shinsatsu", [1.0, 0.9, 0.6], [2.3, 0.45, 3.5], b.mat("#d0d8d8")));
  b.register("yakuhin", b.box("yakuhin", [0.4, 1.8, 1.4], [2.7, 0.9, 7], b.mat("#b0b8a8")));
  b.register("karte", b.box("karte", [0.4, 0.05, 0.3], [-2.4, 1.0, 8], b.mat("#f0f0e0")));
  b.sign("db-s", ["入院室", "面会は午前中のみ"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#40808a", fg: "#ffffff" });
  b.lamp("db", [0, 2.5999999999999996, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("db", [0, 2.5999999999999996, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kai", [1.6, 0, 9.2], { ...fig, cloth: "#3a3a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kai2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
