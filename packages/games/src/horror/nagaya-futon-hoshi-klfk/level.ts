import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 和室の寝室（x=-2.5〜2.5, z=0〜12）。布団 futon2, 乾燥機 kansouki, 押入れ oshiire2, 障子 shouji3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a888");
  const wall = b.mat("#8a7858");
  const ceil = b.mat("#a89868");
  b.room("fh", [0, 0, 6.0], 5, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("futon2", b.box("futon2", [1.2, 0.5, 2.0], [-1.0, 0.25, 5], b.mat("#c0a0c0")));
  b.register("kansouki", b.box("kansouki", [0.5, 0.4, 0.5], [1.8, 0.2, 4], b.mat("#d0d0d0")));
  b.register("oshiire2", b.box("oshiire2", [1.4, 2.0, 0.6], [1.5, 1.0, 8], b.mat("#7a6a50")));
  b.register("shouji3", b.box("shouji3", [1.6, 1.8, 0.1], [-1.0, 0.9, 10.8], b.mat("#e8e0c0")));
  b.sign("fh-s", ["寝室", "布団乾燥　九十分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a7a58", fg: "#402010" });
  b.lamp("fh", [0, 2.3, 3.5999999999999996], "#e8d8a0", 0.09, 6, true);
  b.lamp("fh", [0, 2.3, 8.399999999999999], "#e8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nebou", [-1.0, 0, 9.6], { ...fig, cloth: "#e8d8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nebou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
