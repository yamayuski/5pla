import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 竹細工の作業場（x=-3〜3, z=0〜11）。編みかけの籠 kago2, 竹ひごの束 take, 小刀 kogatana, 注文書 chuumon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8050");
  const wall = b.mat("#909868");
  const ceil = b.mat("#383c24");
  b.room("tz", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("kago2", b.box("kago2", [1.2, 1.2, 1.2], [-1.8, 0.6, 3.5], b.mat("#a8a060")));
  b.register("take", b.box("take", [0.3, 1.8, 0.3], [2.7, 0.9, 5], b.mat("#709050")));
  b.register("kogatana", b.box("kogatana", [0.3, 0.04, 0.08], [-2.4, 0.95, 7.5], b.mat("#909090")));
  b.register("chuumon", b.box("chuumon", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#d8d0b0")));
  b.sign("tz-s", ["作業場", "籠　三つ　明朝納品"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#505830", fg: "#f4ffd8" });
  b.lamp("tz", [0, 2.5, 3.3], "#e8f0b0", 0.09, 6, true);
  b.lamp("tz", [0, 2.5, 7.699999999999999], "#e8f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("take-oyaji", [1.6, 0, 8.8], { ...fig, cloth: "#2c3020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("take-oyaji2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
