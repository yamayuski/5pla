import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の噴水広場（x=-3〜3, z=0〜13）。噴水の縁 fuchi, ベンチ benchi, 時刻表示板 jikoku, 排水口 haisui, 駅への階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707078");
  const wall = b.mat("#585860");
  const ceil = b.mat("#101420");
  b.room("fh", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020308"), { locked: true, interactive: false });
  b.register("fuchi", b.box("fuchi", [2.4, 0.5, 2.4], [0.0, 0.25, 6], b.mat("#808890")));
  b.register("benchi", b.box("benchi", [1.6, 0.5, 0.5], [-2.2, 0.25, 3], b.mat("#6a5a48")));
  b.register("jikoku", b.box("jikoku", [0.6, 1.6, 0.2], [2.4, 0.8, 3.5], b.mat("#202020")));
  b.register("haisui", b.box("haisui", [0.6, 0.05, 0.6], [1.5, 0.02, 9], b.mat("#303030")));
  b.sign("fh-s", ["広場", "噴水　運転時間　九時　から　二十二時"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#204060", fg: "#e0f0ff" });
  b.lamp("fh", [0, 3.8, 3.9], "#a0c0ff", 0.09, 6, true);
  b.lamp("fh", [0, 3.8, 9.1], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fh-hito", [0.0, 0, 11.6], { ...fig, cloth: "#04060c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fh-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
