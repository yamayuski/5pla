import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪の降った家の前庭と玄関（x=-3〜3, z=0〜12）。雪かきスコップ shovel, 雪だるま daruma, 車 kuruma, 玄関灯 lamp, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#98a8b8");
  const wall = b.mat("#a8b8c8");
  const ceil = b.mat("#d0d8e0");
  b.room("yk", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a10"), { locked: true, interactive: false });
  b.register("shovel", b.box("shovel", [0.1, 1.0, 0.3], [-2.2, 0.5, 2], b.mat("#d04020")));
  b.register("daruma", b.box("daruma", [0.8, 1.2, 0.8], [2.0, 0.6, 4.5], b.mat("#f0f4f8")));
  b.register("kuruma", b.box("kuruma", [1.6, 1.2, 3.0], [-2.0, 0.6, 8], b.mat("#c8d0d8")));
  b.register("lamp", b.box("lamp", [0.2, 0.3, 0.2], [2.4, 2.2, 10], b.mat("#f0d890")));
  b.sign("yk-s", ["前庭", "大雪警報　（外出は　お控えください）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#708090", fg: "#f0f8ff" });
  b.lamp("yk", [0, 3.8, 3.5999999999999996], "#e8f0ff", 0.09, 6, true);
  b.lamp("yk", [0, 3.8, 8.399999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 10.8], { ...fig, cloth: "#0a0c12", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
