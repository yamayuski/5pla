import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冬山の避難小屋（x=-3〜3, z=0〜11）。寝袋列 nebukuro, ストーブ stove, 登山届 todoke, ザック zakku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5648");
  const wall = b.mat("#6c6658");
  const ceil = b.mat("#24201a");
  b.room("oy", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("nebukuro", b.box("nebukuro", [1.0, 0.2, 2.0], [-2.0, 0.1, 3.5], b.mat("#805040")));
  b.register("stove", b.box("stove", [0.5, 0.7, 0.5], [2.5, 0.35, 4.8], b.mat("#303030")));
  b.register("todoke", b.box("todoke", [0.4, 0.05, 0.3], [-2.4, 0.9, 8], b.mat("#e0d8c0")));
  b.register("zakku", b.box("zakku", [0.5, 0.7, 0.4], [2.4, 0.35, 9], b.mat("#406040")));
  b.sign("oy-s", ["避難小屋", "冬季　無人　定員　五名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383020", fg: "#ffeed0" });
  b.lamp("oy", [0, 2.1999999999999997, 3.3], "#ffc890", 0.09, 6, true);
  b.lamp("oy", [0, 2.1999999999999997, 7.699999999999999], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oyama-kage", [1.6, 0, 8.8], { ...fig, cloth: "#100c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oyama-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
