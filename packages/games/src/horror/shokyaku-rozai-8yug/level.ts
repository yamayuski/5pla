import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 清掃工場の炉前室（x=-3〜3, z=0〜12）。焼却炉 rozai, 覗き窓 nozoki, 制御盤 seigyo, ごみ投入口 toonyu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5c50");
  const wall = b.mat("#8a7a6c");
  const ceil = b.mat("#403830");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100c08"), { locked: true, interactive: false });
  b.register("rozai", b.box("rozai", [2.4, 2.6, 1.2], [0, 1.3, 11], b.mat("#4a3c30")));
  b.register("nozoki", b.box("nozoki", [0.4, 0.4, 0.1], [0, 1.5, 10.3], b.mat("#ff8030")));
  b.register("seigyo", b.box("seigyo", [0.8, 1.4, 0.5], [-2.5, 0.7, 4], b.mat("#5a6a5a")));
  b.register("toonyu", b.box("toonyu", [1.2, 0.6, 1.2], [2.2, 0.3, 6], b.mat("#303030")));
  b.sign("sk-s", ["炉前室", "炉内温度　八百五十度"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c04020", fg: "#fff0d8" });
  b.lamp("sk", [0, 3.1999999999999997, 3.5999999999999996], "#ffb060", 0.09, 6, true);
  b.lamp("sk", [0, 3.1999999999999997, 8.399999999999999], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kage9", [1.5, 0, 8.0], { ...fig, cloth: "#201a16", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kage10", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
