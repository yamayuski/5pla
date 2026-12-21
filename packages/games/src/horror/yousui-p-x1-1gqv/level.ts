import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農業用揚水ポンプ場の機械室（x=-3〜3, z=0〜12）。ポンプ pump, 制御盤 panel, 水位計 gauge, 吸水槽の点検蓋 hatch, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707878");
  const wall = b.mat("#808888");
  const ceil = b.mat("#30383a");
  b.room("yp", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("pump", b.box("pump", [1.6, 1.0, 1.2], [-2.0, 0.5, 3], b.mat("#4a6a5a")));
  b.register("panel", b.box("panel", [0.5, 1.8, 1.0], [2.6, 0.9, 5], b.mat("#808078")));
  b.register("gauge", b.box("gauge", [0.2, 1.4, 0.5], [-2.8, 1.4, 7.5], b.mat("#c0c0b0")));
  b.register("hatch", b.box("hatch", [1.2, 0.1, 1.2], [1.5, 0.05, 9.5], b.mat("#404848")));
  b.sign("yp-s", ["ポンプ場", "吸水槽内　立入禁止　水位注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203028", fg: "#c8e8d8" });
  b.lamp("yp", [0, 3.1999999999999997, 3.5999999999999996], "#c0d8d0", 0.09, 6, true);
  b.lamp("yp", [0, 3.1999999999999997, 8.399999999999999], "#c0d8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yp-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yp-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
