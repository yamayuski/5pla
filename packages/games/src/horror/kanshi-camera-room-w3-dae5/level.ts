import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さなビルの警備室（x=-3〜3, z=0〜9）。モニター群 monitor, 警備日誌 nisshi, 巡回キー key, 仮眠ベッド bed, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#909888");
  const ceil = b.mat("#404840");
  b.room("km", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050605"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [2.4, 1.0, 0.3], [0, 1.6, 0.4], b.mat("#101410")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.04, 0.3], [1.2, 0.9, 2.5], b.mat("#e0e0d0")));
  b.register("key", b.box("key", [0.1, 0.1, 0.02], [-2.4, 1.2, 4], b.mat("#c0b040")));
  b.register("bed", b.box("bed", [0.9, 0.4, 1.8], [2.0, 0.2, 6.5], b.mat("#586058")));
  b.sign("km-s", ["警備室", "異常　なし　（一名在室）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#606858", fg: "#e8ffe8" });
  b.lamp("km", [0, 2.3, 2.6999999999999997], "#d0f0d0", 0.09, 6, true);
  b.lamp("km", [0, 2.3, 6.3], "#d0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [-1.8, 0, 6.2], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
