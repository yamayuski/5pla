import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 物流センターの冷凍庫（x=-3〜3, z=0〜13）。冷凍パレット pareto, 温度計 ondokei, 分厚い扉 atsui-tobira, ハンディ端末 handy, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8c0d0");
  const wall = b.mat("#b8d0e0");
  const ceil = b.mat("#506070");
  b.room("sh", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030507"), { locked: true, interactive: false });
  b.register("pareto", b.box("pareto", [1.6, 1.4, 1.2], [-2.0, 0.7, 3], b.mat("#d0e0ec")));
  b.register("ondokei", b.box("ondokei", [0.3, 0.3, 0.05], [2.9, 1.6, 5], b.mat("#e0e0e0")));
  b.register("handy", b.box("handy", [0.15, 0.25, 0.05], [0.5, 1.0, 7], b.mat("#303840")));
  b.register("atsui-tobira", b.box("atsui-tobira", [1.2, 2.2, 0.2], [2.5, 1.1, 10], b.mat("#889098")));
  b.sign("sh-s", ["冷凍庫", "庫内　マイナス二十五度　（長時間の作業禁止）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#304050", fg: "#e0f4ff" });
  b.lamp("sh", [0, 3.1999999999999997, 3.9], "#d0f0ff", 0.09, 6, true);
  b.lamp("sh", [0, 3.1999999999999997, 9.1], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 11.8], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
