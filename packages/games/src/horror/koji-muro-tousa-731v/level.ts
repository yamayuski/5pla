import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 酒蔵の麹室（x=-3〜3, z=0〜11）。蒸米の山 mushimai, 温度計 ondo, 麹蓋 kojibuta, 杜氏の日誌 toji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#9a8a70");
  const ceil = b.mat("#403828");
  b.room("kj", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("mushimai", b.box("mushimai", [1.6, 0.7, 1.2], [-1.8, 0.35, 3], b.mat("#e8e0c8")));
  b.register("ondo", b.box("ondo", [0.1, 0.6, 0.1], [2.7, 1.3, 4.8], b.mat("#c04030")));
  b.register("kojibuta", b.box("kojibuta", [1.0, 0.4, 0.8], [-2.3, 0.5, 7.5], b.mat("#a08850")));
  b.register("toji", b.box("toji", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#d8d0b0")));
  b.sign("kj-s", ["麹室", "室温　三十六度　保て"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a5a40", fg: "#fff0d0" });
  b.lamp("kj", [0, 2.3, 3.3], "#ffd890", 0.09, 6, true);
  b.lamp("kj", [0, 2.3, 7.699999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("koji-toji", [-1.6, 0, 8.6], { ...fig, cloth: "#e0d8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koji-toji2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
