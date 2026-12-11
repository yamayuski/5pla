import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 補聴器の調整室（x=-3〜3, z=0〜11）。防音室 bouon, 検査機 kensa, 補聴器の棚 hochoki, 耳型 mimigata, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0b4");
  const wall = b.mat("#e8e0d4");
  const ceil = b.mat("#a09888");
  b.room("hc", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a2620"), { locked: true, interactive: false });
  b.register("bouon", b.box("bouon", [1.4, 2.0, 1.4], [-2.1, 1.0, 4], b.mat("#8a8478")));
  b.register("kensa", b.box("kensa", [0.7, 0.4, 0.5], [2.4, 0.95, 4], b.mat("#606860")));
  b.register("hochoki", b.box("hochoki", [0.4, 1.6, 1.4], [2.8, 0.8, 7.5], b.mat("#a09080")));
  b.register("mimigata", b.box("mimigata", [0.6, 0.3, 0.4], [-2.4, 0.9, 8.5], b.mat("#e0c8b0")));
  b.sign("hc-s", ["調整室", "小さな音から順に、確認"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#5a6a7a", fg: "#ffffff" });
  b.lamp("hc", [0, 2.5999999999999996, 3.3], "#fff4e0", 0.09, 6, true);
  b.lamp("hc", [0, 2.5999999999999996, 7.699999999999999], "#fff4e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakusan", [-1.6, 0, 9.4], { ...fig, cloth: "#706a64", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyakusan2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
