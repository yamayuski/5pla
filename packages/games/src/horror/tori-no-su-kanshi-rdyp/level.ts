import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の電柱の足元の路地（x=-3〜3, z=0〜12）。電柱 denchu, 巣の籠 su, 脚立 kyatatsu, 塀 hei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#2a2a2c");
  b.room("ts", [0, 0, 6.0], 6, 12, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04050a"), { locked: true, interactive: false });
  b.register("denchu", b.box("denchu", [0.5, 4.0, 0.5], [-2.2, 2.0, 4], b.mat("#5a4a3a")));
  b.register("su", b.box("su", [0.6, 0.4, 0.6], [2.2, 0.2, 5.5], b.mat("#8a7a4a")));
  b.register("kyatatsu", b.box("kyatatsu", [0.6, 2.0, 0.6], [-2.0, 1.0, 8], b.mat("#8a8a8a")));
  b.register("hei", b.box("hei", [0.2, 1.6, 3.0], [2.8, 0.8, 8], b.mat("#6a6a60")));
  b.sign("ts-s", ["路地", "電力会社　点検中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a5a6a", fg: "#ffffff" });
  b.lamp("ts", [0, 4.3, 3.5999999999999996], "#c0d0e0", 0.09, 6, true);
  b.lamp("ts", [0, 4.3, 8.399999999999999], "#c0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("karasu", [1.6, 0, 9.6], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("karasu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
