import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 介護施設の廊下と居室（x=-3〜3, z=0〜12）。ナースコール盤 call, 車椅子 kuruma2, 居室の戸 shitsu, 配膳ワゴン wagon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d0c0");
  const wall = b.mat("#a8a898");
  const ceil = b.mat("#c0c0b0");
  b.room("kg2", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080a"), { locked: true, interactive: false });
  b.register("call", b.box("call", [0.8, 0.5, 0.1], [-2.2, 1.6, 3.5], b.mat("#e8e8e0")));
  b.register("kuruma2", b.box("kuruma2", [0.7, 0.9, 0.7], [2.0, 0.45, 5], b.mat("#4a4a5a")));
  b.register("shitsu", b.box("shitsu", [1.0, 2.0, 0.1], [-1.2, 1.0, 8.5], b.mat("#b0a890")));
  b.register("wagon", b.box("wagon", [0.6, 0.9, 1.0], [2.0, 0.45, 8.5], b.mat("#9a9a9a")));
  b.sign("kg2-s", ["廊下", "夜勤　巡回表"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a8a7a", fg: "#ffffff" });
  b.lamp("kg2", [0, 2.5999999999999996, 3.5999999999999996], "#f0f0d0", 0.09, 6, true);
  b.lamp("kg2", [0, 2.5999999999999996, 8.399999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oubaa", [1.4, 0, 9.8], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oubaa2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
