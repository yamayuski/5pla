import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 蕎麦打ち場（x=-3〜3, z=0〜11）。のし板 noshi, 麺棒 mebou, 包丁 houcho, 石臼 usu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b890");
  const wall = b.mat("#e0d4b0");
  const ceil = b.mat("#807860");
  b.room("so", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1810"), { locked: true, interactive: false });
  b.register("noshi", b.box("noshi", [1.8, 0.1, 1.2], [-1.8, 0.9, 3.5], b.mat("#e0c890")));
  b.register("mebou", b.box("mebou", [1.2, 0.1, 0.1], [2.6, 0.9, 4.5], b.mat("#b89860")));
  b.register("houcho", b.box("houcho", [0.5, 0.05, 0.1], [-2.7, 1.0, 7], b.mat("#b0b8c0")));
  b.register("usu", b.box("usu", [0.9, 0.6, 0.9], [2.4, 0.3, 8.5], b.mat("#808078")));
  b.sign("so-s", ["打ち場", "本日　二八　三十食"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a08850", fg: "#fffbe8" });
  b.lamp("so", [0, 2.5999999999999996, 3.3], "#fff0c0", 0.09, 6, true);
  b.lamp("so", [0, 2.5999999999999996, 7.699999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("soba-obaa", [1.7, 0, 9], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("soba-obaa2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
