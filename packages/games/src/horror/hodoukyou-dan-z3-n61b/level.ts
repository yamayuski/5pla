import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の歩道橋（x=-1.5〜1.5, z=0〜16）。手すり tesuri, 標識 hyoushiki, 街灯 gaitou, 防犯ミラー mirror, 階段口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a68");
  const wall = b.mat("#7a7a78");
  const ceil = b.mat("#2a2a28");
  b.room("hd", [0, 0, 8.0], 3, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 3.0], [-1.4, 0.5, 4.0], b.mat("#606060")));
  b.register("hyoushiki", b.box("hyoushiki", [0.8, 0.6, 0.05], [1.3, 1.8, 7.0], b.mat("#2060a0")));
  b.register("gaitou", b.box("gaitou", [0.3, 3.0, 0.3], [-1.3, 1.5, 10.0], b.mat("#404040")));
  b.register("mirror", b.box("mirror", [0.4, 0.4, 0.05], [1.4, 2.0, 12.5], b.mat("#a0b0c0")));
  b.sign("hd-s", ["歩道橋", "階段　二十四段　（足元注意）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#205080", fg: "#f0f8ff" });
  b.lamp("hd", [0, 3.8, 4.8], "#ffe0a0", 0.09, 6, true);
  b.lamp("hd", [0, 3.8, 11.2], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hd-hito", [0.0, 0, 14.5], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hd-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
