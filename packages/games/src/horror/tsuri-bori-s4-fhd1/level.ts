import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋内釣り堀（x=-3〜3, z=0〜12）。釣り竿 sao, 生簀の縁 ikesu, 網 ami, 魚拓の壁 gyotaku, 事務所の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506058");
  const wall = b.mat("#607068");
  const ceil = b.mat("#203028");
  b.room("tb", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010302"), { locked: true, interactive: false });
  b.register("sao", b.box("sao", [0.1, 1.8, 0.1], [-1.5, 0.9, 3], b.mat("#604020")));
  b.register("ikesu", b.box("ikesu", [2.4, 0.3, 2.0], [1.0, 0.15, 5.5], b.mat("#406070")));
  b.register("ami", b.box("ami", [0.3, 1.4, 0.3], [-2.6, 0.7, 8], b.mat("#a0a060")));
  b.register("gyotaku", b.box("gyotaku", [1.2, 0.8, 0.1], [2.9, 1.6, 10], b.mat("#e0e0d0")));
  b.sign("tb-s", ["釣り堀", "釣れた魚は　全て　お持ち帰り"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305858", fg: "#c0fff0" });
  b.lamp("tb", [0, 3.0, 3.5999999999999996], "#a0f0d0", 0.09, 6, true);
  b.lamp("tb", [0, 3.0, 8.399999999999999], "#a0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
