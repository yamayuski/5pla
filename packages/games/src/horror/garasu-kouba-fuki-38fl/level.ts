import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 吹きガラス工房（x=-3〜3, z=0〜12）。炉 ro, 吹き竿 sao, ガラス瓶の棚 tana3, 作業台 daidai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503020");
  const wall = b.mat("#704838");
  const ceil = b.mat("#241008");
  b.room("gr", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0402"), { locked: true, interactive: false });
  b.register("ro", b.box("ro", [1.2, 1.4, 1.0], [-2.2, 0.7, 3.5], b.mat("#802818")));
  b.register("sao", b.box("sao", [0.1, 0.1, 2.0], [2.6, 1.0, 4.5], b.mat("#808080")));
  b.register("tana3", b.box("tana3", [1.4, 1.6, 0.4], [-2.4, 0.8, 8], b.mat("#785840")));
  b.register("daidai", b.box("daidai", [1.2, 0.9, 0.7], [2.3, 0.45, 9], b.mat("#605848")));
  b.sign("gr-s", ["工房", "炉　火落とし前"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c05020", fg: "#fff0d0" });
  b.lamp("gr", [0, 3.0, 3.5999999999999996], "#ff9850", 0.09, 6, true);
  b.lamp("gr", [0, 3.0, 8.399999999999999], "#ff9850", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("garasu-k", [1.6, 0, 9.6], { ...fig, cloth: "#a0c0c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("garasu-k2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
