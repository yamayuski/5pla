import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの非常階段（x=-1.5〜1.5, z=0〜16の細長い踊り場通路）。非常ベル bell, 消火器 shoukaki, 誘導灯 yuudou, 防火扉 bouka, 一階の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#7a7a70");
  const ceil = b.mat("#3a3a34");
  b.room("hb", [0, 0, 8.0], 3, 16, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("bell", b.box("bell", [0.3, 0.3, 0.15], [1.3, 1.6, 3], b.mat("#c02020")));
  b.register("shoukaki", b.box("shoukaki", [0.3, 0.6, 0.3], [-1.2, 0.3, 6], b.mat("#c02020")));
  b.register("yuudou", b.box("yuudou", [0.6, 0.3, 0.1], [0, 2.6, 9], b.mat("#20a040")));
  b.register("bouka", b.box("bouka", [1.2, 2.0, 0.1], [0, 1.0, 12], b.mat("#808880")));
  b.sign("hb-s", ["非常階段", "避難経路　（火災時は　階段で）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#305030", fg: "#d0ffd0" });
  b.lamp("hb", [0, 2.8, 4.8], "#e0f0d0", 0.09, 6, true);
  b.lamp("hb", [0, 2.8, 11.2], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hb-hito", [0.0, 0, 14.5], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hb-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
