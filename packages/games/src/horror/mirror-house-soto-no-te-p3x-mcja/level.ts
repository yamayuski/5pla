import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉園後の遊園地のミラーハウス（x=-3〜3, z=0〜12）。大鏡 kagami1, 歪みの鏡 yugami, 案内図 map, 床のライン line, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303040");
  const wall = b.mat("#585870");
  const ceil = b.mat("#101018");
  b.room("mh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020206"), { locked: true, interactive: false });
  b.register("kagami1", b.box("kagami1", [2.0, 2.2, 0.05], [-1.0, 1.1, 3], b.mat("#c0c8e8")));
  b.register("yugami", b.box("yugami", [1.2, 2.0, 0.05], [2.9, 1.0, 6], b.mat("#c8c0d8")));
  b.register("map", b.box("map", [0.6, 0.8, 0.05], [-2.9, 1.4, 8], b.mat("#f0f0e0")));
  b.register("line", b.box("line", [0.1, 0.02, 3.0], [0, 0.01, 5], b.mat("#f0c040")));
  b.sign("mh-s", ["ミラーハウス", "出口　←　（←　←　←）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#202030", fg: "#e8e8ff" });
  b.lamp("mh", [0, 2.8, 3.5999999999999996], "#e0e0ff", 0.09, 6, true);
  b.lamp("mh", [0, 2.8, 8.399999999999999], "#e0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mh-hito", [0.0, 0, 10.0], { ...fig, cloth: "#080810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
