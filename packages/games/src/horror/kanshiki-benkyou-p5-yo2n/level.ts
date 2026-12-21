import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 警備室（x=-3〜3, z=0〜12）。モニター壁 monitor, 警備日誌 nisshi, 巡回キー key, ポット pot, 廊下への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a606a");
  const wall = b.mat("#6a707a");
  const ceil = b.mat("#2a303a");
  b.room("kb", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [3.0, 1.2, 0.2], [0, 1.6, 0.6], b.mat("#101820")));
  b.register("nisshi", b.box("nisshi", [0.6, 0.1, 0.4], [-1.8, 0.9, 3], b.mat("#c0b090")));
  b.register("key", b.box("key", [0.3, 0.3, 0.1], [2.7, 1.5, 5], b.mat("#c0a030")));
  b.register("pot", b.box("pot", [0.4, 0.5, 0.4], [2.5, 0.9, 8], b.mat("#c0c0c0")));
  b.sign("kb-s", ["警備室", "異常なし　（当直　一名）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#204060", fg: "#f0f8ff" });
  b.lamp("kb", [0, 2.8, 3.5999999999999996], "#80e0ff", 0.09, 6, true);
  b.lamp("kb", [0, 2.8, 8.399999999999999], "#80e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#05070a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
