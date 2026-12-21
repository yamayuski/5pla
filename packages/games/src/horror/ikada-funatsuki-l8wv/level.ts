import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川岸の筏置き場（x=-3〜3, z=0〜12）。筏 ikada1, 竹竿 sao, 荷札 nifuda, 灯籠 tourou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404c48");
  const wall = b.mat("#586460");
  const ceil = b.mat("#222a28");
  b.room("if", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0a"), { locked: true, interactive: false });
  b.register("ikada1", b.box("ikada1", [2.2, 0.2, 3.0], [-1.5, 0.1, 4], b.mat("#7a6038")));
  b.register("sao", b.box("sao", [0.1, 2.0, 0.1], [2.6, 1.0, 3.5], b.mat("#a89860")));
  b.register("nifuda", b.box("nifuda", [0.3, 0.4, 0.05], [-2.7, 1.2, 8], b.mat("#d8d0a0")));
  b.register("tourou", b.box("tourou", [0.4, 0.8, 0.4], [2.4, 0.4, 9], b.mat("#808078")));
  b.sign("if-s", ["船着き", "本日　最終便　出航済み"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304040", fg: "#e0fff8" });
  b.lamp("if", [0, 2.5999999999999996, 3.5999999999999996], "#a0d8d0", 0.09, 6, true);
  b.lamp("if", [0, 2.5999999999999996, 8.399999999999999], "#a0d8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kawa-hito", [1.7, 0, 9.6], { ...fig, cloth: "#283838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kawa-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
