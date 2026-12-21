import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄道博物館のシミュレータ室（x=-3〜3, z=0〜12）。シミュレータ simu, 駅名標 ekimei, 切符の展示 kippu3, 信号機 shingo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586068");
  const wall = b.mat("#78808a");
  const ceil = b.mat("#383e44");
  b.room("kd", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c10"), { locked: true, interactive: false });
  b.register("simu", b.box("simu", [1.2, 1.4, 1.4], [-2.0, 0.7, 4], b.mat("#304860")));
  b.register("ekimei", b.box("ekimei", [1.0, 0.5, 0.1], [2.8, 1.5, 5], b.mat("#2a6a3a")));
  b.register("kippu3", b.box("kippu3", [1.2, 0.9, 0.5], [2.3, 0.45, 8], b.mat("#a09880")));
  b.register("shingo", b.box("shingo", [0.3, 2.0, 0.3], [-2.5, 1.0, 8.5], b.mat("#303030")));
  b.sign("kd-s", ["博物館", "運転体験　本日終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a5a8a", fg: "#ffffff" });
  b.lamp("kd", [0, 3.0, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("kd", [0, 3.0, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shasho", [1.6, 0, 9.6], { ...fig, cloth: "#2a3040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shasho2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
