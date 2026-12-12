import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 座敷（x=-3〜3, z=0〜12）。三味線 shamis, 撥入れ bachi, 座布団 zabuton, 行灯 andon2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4838");
  const wall = b.mat("#705840");
  const ceil = b.mat("#30241a");
  b.room("sm", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("shamis", b.box("shamis", [0.3, 0.1, 1.2], [-1.8, 0.7, 3.5], b.mat("#40281c")));
  b.register("bachi", b.box("bachi", [0.3, 0.1, 0.2], [2.5, 0.5, 5], b.mat("#d8c8a0")));
  b.register("zabuton", b.box("zabuton", [0.7, 0.1, 0.7], [-1.5, 0.05, 7], b.mat("#802020")));
  b.register("andon2", b.box("andon2", [0.4, 1.0, 0.4], [2.6, 0.5, 9], b.mat("#d8b878")));
  b.sign("sm-s", ["座敷", "本日　貸切"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503828", fg: "#ffe8c8" });
  b.lamp("sm", [0, 2.5, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("sm", [0, 2.5, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zatou", [-1.6, 0, 9.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zatou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
