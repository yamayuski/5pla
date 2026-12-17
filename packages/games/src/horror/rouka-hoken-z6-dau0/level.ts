import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の保健室（x=-3〜3, z=0〜12）。ベッド bed2, カーテン curtain, 薬品棚 kusuri, 体重計 taijuu, 廊下の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8b8");
  const wall = b.mat("#d0d8c8");
  const ceil = b.mat("#6a7260");
  b.room("hh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("bed2", b.box("bed2", [1.0, 0.5, 2.0], [-1.8, 0.25, 8], b.mat("#e8e8f0")));
  b.register("curtain", b.box("curtain", [2.0, 1.8, 0.05], [1.0, 0.9, 7], b.mat("#a0c0b0")));
  b.register("kusuri", b.box("kusuri", [0.5, 1.8, 1.4], [2.7, 0.9, 3], b.mat("#c0c8c0")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [-2, 0.05, 3], b.mat("#808080")));
  b.sign("hh-s", ["保健室", "本日の来室者　〇名　（ベッド使用中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#208060", fg: "#f0fff8" });
  b.lamp("hh", [0, 2.8, 3.5999999999999996], "#f0fff0", 0.09, 6, true);
  b.lamp("hh", [0, 2.8, 8.399999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hh-hito", [0.0, 0, 10.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
