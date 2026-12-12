import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 印刷所の活字棚の前（x=-3〜3, z=0〜12）。活字ケース jiketsu, 印刷機 insatsuki, 校正刷り kouseizuri, インク壺 inku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4438");
  const wall = b.mat("#5c5444");
  const ceil = b.mat("#242018");
  b.room("ki", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("jiketsu", b.box("jiketsu", [0.9, 0.8, 0.5], [-2.2, 0.4, 3], b.mat("#604830")));
  b.register("insatsuki", b.box("insatsuki", [1.4, 1.2, 1.0], [2.0, 0.6, 5], b.mat("#404848")));
  b.register("kouseizuri", b.box("kouseizuri", [0.4, 0.05, 0.3], [-2.4, 0.95, 8], b.mat("#e8e4d0")));
  b.register("inku", b.box("inku", [0.3, 0.3, 0.3], [2.5, 0.9, 9.5], b.mat("#101010")));
  b.sign("ki-s", ["印刷所", "校了　前夜"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504830", fg: "#fff0c8" });
  b.lamp("ki", [0, 2.8, 3.5999999999999996], "#e8d8a0", 0.09, 6, true);
  b.lamp("ki", [0, 2.8, 8.399999999999999], "#e8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("katsuji-hito", [1.5, 0, 9.8], { ...fig, cloth: "#1c1810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("katsuji-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
