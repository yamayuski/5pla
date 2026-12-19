import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の小さな美容室（x=-2〜2, z=0〜10）。セット椅子 isu, シャンプー台 shanpu, 雑誌棚 zasshi, ドライヤー dryer, 入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a78");
  const wall = b.mat("#6a5a58");
  const ceil = b.mat("#2a2020");
  b.room("by", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020101"), { locked: true, interactive: false });
  b.register("isu", b.box("isu", [0.8, 1.0, 0.8], [-1.0, 0.5, 3.0], b.mat("#a03040")));
  b.register("shanpu", b.box("shanpu", [0.8, 0.8, 1.2], [1.0, 0.4, 5.5], b.mat("#d0d0d0")));
  b.register("zasshi", b.box("zasshi", [1.2, 1.0, 0.3], [-1.7, 0.5, 7.5], b.mat("#7a6a50")));
  b.register("dryer", b.box("dryer", [0.5, 0.5, 0.5], [1.4, 1.0, 8.5], b.mat("#303030")));
  b.sign("by-s", ["美容室", "本日の　予約　全て　終了しました"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2020", fg: "#fff0e8" });
  b.lamp("by", [0, 2.4, 3.0], "#fff0e8", 0.09, 6, true);
  b.lamp("by", [0, 2.4, 7.0], "#fff0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("by-hito", [0.0, 0, 8.4], { ...fig, cloth: "#060403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("by-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
