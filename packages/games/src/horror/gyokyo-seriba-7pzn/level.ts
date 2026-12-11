import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁協の競り場（x=-3〜3, z=0〜10）。水揚げ札 fuda9、氷のケース koori3、秤 hakari7、搬入口の窓 hannyu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#386070");
  const wall = b.mat("#587c88");
  const ceil = b.mat("#284858");
  b.room("gk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1c24"), { locked: true, interactive: false });
  b.register("fuda9", b.box("fuda9", [0.5, 0.05, 0.4], [0.4, 0.9, 3.5], b.mat("#e8e0c8")));
  b.register("koori3", b.box("koori3", [2.4, 0.6, 1.0], [-1.5, 0.3, 6], b.mat("#c8e0e8")));
  b.register("hakari7", b.box("hakari7", [0.7, 1.0, 0.7], [2.2, 0.5, 6], b.mat("#808888")));
  b.register("hannyu", b.box("hannyu", [1.6, 1.2, 0.05], [0, 1.5, 9.85], b.mat("#182830")));
  b.sign("gk-s", ["本日の水揚げ", "あと一"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#204860", fg: "#e0f4ff" });
  b.lamp("gk", [0, 2.6, 3], "#d0f0f8", 0.1, 6, true);
  b.lamp("gk", [0, 2.6, 7], "#c0e0f0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryoushi", [-2.2, 0, 8.4], { ...fig, cloth: "#203840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryoushi2", [0, 0, 9.2], { ...fig, cloth: "#081014", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
