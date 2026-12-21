import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ロープウェイ山頂駅（x=-3〜3, z=0〜12）。ゴンドラ gondola, 運転盤 unten2, 切符箱 kippu2, 展望窓 tenbou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a6a");
  const wall = b.mat("#6a7a8a");
  const ceil = b.mat("#2a3640");
  b.room("rw", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c10"), { locked: true, interactive: false });
  b.register("gondola", b.box("gondola", [1.6, 1.8, 2.4], [-1.8, 0.9, 5], b.mat("#c84030")));
  b.register("unten2", b.box("unten2", [0.8, 1.0, 0.5], [2.4, 0.5, 3.5], b.mat("#7a8088")));
  b.register("kippu2", b.box("kippu2", [0.5, 0.5, 0.4], [2.5, 0.25, 7], b.mat("#a09070")));
  b.register("tenbou", b.box("tenbou", [1.6, 1.2, 0.1], [-1.5, 1.6, 11.8], b.mat("#8aa0c0")));
  b.sign("rw-s", ["山頂駅", "最終便　午後九時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a5a8a", fg: "#ffffff" });
  b.lamp("rw", [0, 3.1999999999999997, 3.5999999999999996], "#d0e8ff", 0.09, 6, true);
  b.lamp("rw", [0, 3.1999999999999997, 8.399999999999999], "#d0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rider", [1.6, 0, 9.4], { ...fig, cloth: "#383840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rider2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
