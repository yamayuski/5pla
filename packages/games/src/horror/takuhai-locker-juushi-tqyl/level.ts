import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションの宅配ボックス室（x=-3〜3, z=0〜9）。宅配ボックス takuhai、テンキー tenkey、管理人の窓 kanri、掲示板 keijiM、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a090");
  const wall = b.mat("#c0c0ae");
  const ceil = b.mat("#6a6a5a");
  b.room("tb2", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202018"), { locked: true, interactive: false });
  b.register("takuhai", b.box("takuhai", [2.4, 1.8, 0.5], [-1.5, 0.9, 8.5], b.mat("#808888")));
  b.register("tenkey", b.box("tenkey", [0.2, 0.3, 0.1], [1.8, 1.2, 3], b.mat("#202020")));
  b.register("kanri", b.box("kanri", [1.2, 1.0, 0.1], [2.9, 1.4, 6], b.mat("#90a0a0")));
  b.register("keijiM", b.box("keijiM", [0.8, 0.6, 0.05], [-2.9, 1.6, 3], b.mat("#c8c0a0")));
  b.sign("tb2-s", ["宅配", "宅配ボックス室"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#406078", fg: "#ffffff" });
  b.lamp("tb2", [0, 2.4, 2.6999999999999997], "#f0f0d0", 0.09, 6, true);
  b.lamp("tb2", [0, 2.4, 6.3], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haisou", [0.6, 0, 6.4], { ...fig, cloth: "#306030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haisou2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
