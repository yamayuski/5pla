import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寄席の客席と高座（x=-3〜3, z=0〜12）。高座 koza, 座布団 zabuton, めくり mekuri, 下座の太鼓 taiko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a2a20");
  const wall = b.mat("#7a4a30");
  const ceil = b.mat("#3a1a14");
  b.room("ys", [0, 0, 6.0], 7, 12, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080404"), { locked: true, interactive: false });
  b.register("koza", b.box("koza", [3.0, 0.5, 1.4], [0.0, 0.25, 9.5], b.mat("#6a3a20")));
  b.register("zabuton", b.box("zabuton", [0.6, 0.1, 0.6], [0.0, 0.6, 9.5], b.mat("#a03030")));
  b.register("mekuri", b.box("mekuri", [0.8, 1.2, 0.1], [-2.6, 1.0, 7], b.mat("#e8e0c0")));
  b.register("taiko", b.box("taiko", [0.6, 0.5, 0.6], [2.6, 0.3, 6], b.mat("#8a5a30")));
  b.sign("ys-s", ["寄席", "本日　大トリ　口演中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a03030", fg: "#f0e0b0" });
  b.lamp("ys", [0, 3.5999999999999996, 3.5999999999999996], "#f0c080", 0.09, 6, true);
  b.lamp("ys", [0, 3.5999999999999996, 8.399999999999999], "#f0c080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rakugoka", [0, 0, 10.2], { ...fig, cloth: "#3a2a50", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rakugoka2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
