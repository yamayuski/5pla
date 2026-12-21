import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 電話交換局の交換室（x=-3〜3, z=0〜10）。交換盤 kokanban, 通話記録 tsuwa, ヘッドセット hset, 呼出ランプ lampu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3830");
  const wall = b.mat("#6c6050");
  const ceil = b.mat("#4c4438");
  b.room("kk", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1814"), { locked: true, interactive: false });
  b.register("kokanban", b.box("kokanban", [2.0, 1.4, 0.3], [0, 1.2, 9.7], b.mat("#403830")));
  b.register("tsuwa", b.box("tsuwa", [0.5, 0.05, 0.4], [-2.4, 0.9, 4], b.mat("#e0d8c0")));
  b.register("hset", b.box("hset", [0.3, 0.15, 0.2], [2.4, 0.95, 5], b.mat("#202020")));
  b.register("lampu", b.box("lampu", [0.3, 0.2, 0.1], [-2.9, 1.5, 7], b.mat("#e02010")));
  b.sign("kk-s", ["通話は　三分以内", "夜間・交換手のみ"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#d8c8a0", fg: "#301810" });
  b.lamp("kk", [0, 2.4, 3], "#f0d8a0", 0.14, 6, true);
  b.lamp("kk", [0, 2.4, 7], "#e8d098", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kokansyu", [1.8, 0, 7.5], { ...fig, cloth: "#282420", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kokansyu2", [0, 0, 9.0], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
