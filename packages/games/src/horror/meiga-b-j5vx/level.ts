import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜の名画座の客席（x=-2.5〜2.5, z=0〜12）。ポスター poster, 座席 seat, 映写窓 mado, 非常口灯 hijo, ロビーの戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2428");
  const wall = b.mat("#5a2c30");
  const ceil = b.mat("#0c0608");
  b.room("mg", [0, 0, 6.0], 5, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010001"), { locked: true, interactive: false });
  b.register("poster", b.box("poster", [0.9, 1.3, 0.1], [-2.4, 1.5, 2.6], b.mat("#a08060")));
  b.register("seat", b.box("seat", [1.0, 0.5, 0.6], [1.2, 0.3, 5.0], b.mat("#7a1a20")));
  b.register("mado", b.box("mado", [0.4, 0.3, 0.1], [0.0, 2.6, 1.2], b.mat("#d8d8c0")));
  b.register("hijo", b.box("hijo", [0.5, 0.3, 0.1], [2.4, 2.4, 7.0], b.mat("#20a060")));
  b.sign("mg-s", ["名画座", "本日最終回　上映中は　お静かに"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c0608", fg: "#ffb0a0" });
  b.lamp("mg", [0, 3.0, 3.5999999999999996], "#ffb0a0", 0.09, 6, true);
  b.lamp("mg", [0, 3.0, 8.399999999999999], "#ffb0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mg-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050304", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
