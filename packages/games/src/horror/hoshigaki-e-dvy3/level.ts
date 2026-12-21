import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山里の古民家の縁側と軒先（x=-2.5〜2.5, z=0〜12）。干し柿の簾 kaki, 縁側 engawa, 囲炉裏 irori, 臼 usu, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#907050");
  const wall = b.mat("#604020");
  const ceil = b.mat("#0a0604");
  b.room("hg", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("kaki", b.box("kaki", [1.8, 1.2, 0.2], [-1.2, 1.6, 2.8], b.mat("#d07020")));
  b.register("engawa", b.box("engawa", [1.8, 0.3, 0.8], [1.6, 0.15, 5.2], b.mat("#7a5a38")));
  b.register("irori", b.box("irori", [1.0, 0.3, 1.0], [-1.6, 0.15, 7.6], b.mat("#503020")));
  b.register("usu", b.box("usu", [0.7, 0.6, 0.7], [1.8, 0.3, 9.4], b.mat("#8a7050")));
  b.sign("hg-s", ["縁側", "柿　は　七十二　個　数え　直し　て　も　七十三"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0604", fg: "#ffb870" });
  b.lamp("hg", [0, 2.5999999999999996, 3.5999999999999996], "#ffb870", 0.09, 6, true);
  b.lamp("hg", [0, 2.5999999999999996, 8.399999999999999], "#ffb870", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hg-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
