import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 浜の昆布干し場と番屋（x=-3〜3, z=0〜12）。昆布の列 konbu, 番屋の戸棚 todana, 長靴 nagagutsu, 記録板 kiroku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#385058");
  const wall = b.mat("#486068");
  const ceil = b.mat("#18242a");
  b.room("kb", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("konbu", b.box("konbu", [2.4, 1.6, 0.3], [-1.4, 0.8, 3], b.mat("#202c20")));
  b.register("todana", b.box("todana", [1.0, 1.6, 0.5], [2.6, 0.8, 5], b.mat("#586048")));
  b.register("nagagutsu", b.box("nagagutsu", [0.4, 0.5, 0.3], [-2.5, 0.25, 7.5], b.mat("#303030")));
  b.register("kiroku", b.box("kiroku", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("kb-s", ["番屋", "昆布　乾燥　二十枚"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#284048", fg: "#e0f8ff" });
  b.lamp("kb", [0, 2.4, 3.5999999999999996], "#a8d8e8", 0.09, 6, true);
  b.lamp("kb", [0, 2.4, 8.399999999999999], "#a8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("konbu-onna", [-1.6, 0, 9.6], { ...fig, cloth: "#101c18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("konbu-onna2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
