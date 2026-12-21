import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 集合住宅のごみ収集所（x=-2〜2, z=0〜12）。ごみ袋の山 yama, 回収車 sha, 分別表 bunbetsu, 金網扉 kanaami, 収集所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c50");
  const wall = b.mat("#686c60");
  const ceil = b.mat("#242820");
  b.room("kw", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("yama", b.box("yama", [1.2, 0.8, 1.0], [-1.2, 0.4, 3], b.mat("#202020")));
  b.register("sha", b.box("sha", [1.6, 2.0, 2.4], [1.2, 1.0, 6], b.mat("#c0c020")));
  b.register("bunbetsu", b.box("bunbetsu", [0.8, 0.6, 0.1], [-1.9, 1.6, 8], b.mat("#206040")));
  b.register("kanaami", b.box("kanaami", [1.0, 1.6, 0.1], [0.8, 0.8, 10], b.mat("#808080")));
  b.sign("kw-s", ["ごみ収集所", "収集日以外の　排出は　禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283018", fg: "#f0f8c8" });
  b.lamp("kw", [0, 2.5999999999999996, 3.5999999999999996], "#e0e8c8", 0.09, 6, true);
  b.lamp("kw", [0, 2.5999999999999996, 8.399999999999999], "#e0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kw-hito", [0.0, 0, 10.4], { ...fig, cloth: "#040503", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kw-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
