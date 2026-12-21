import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前のタクシー乗り場の屋根下（x=-3.5〜3.5, z=0〜13）。待機車両 taxi、運転手の詰所 tsume、時刻表示 hyouji、傘立て kasa、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303438");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#404850");
  b.room("tx", [0, 0, 6.5], 7, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202428"), { locked: true, interactive: false });
  b.register("taxi", b.box("taxi", [1.8, 1.4, 4.0], [-2.4, 0.7, 6], b.mat("#d8c030")));
  b.register("tsume", b.box("tsume", [1.6, 1.8, 1.2], [3.0, 0.9, 4], b.mat("#506068")));
  b.register("hyouji", b.box("hyouji", [1.0, 0.4, 0.1], [3.45, 2.2, 8], b.mat("#080808")));
  b.register("kasa", b.box("kasa", [0.5, 0.8, 0.5], [3.0, 0.4, 11], b.mat("#505860")));
  b.sign("tx-s", ["タクシー乗り場", "お待ちの方"], [0.8, 0.4], [0, 2.5, 12.9], Math.PI, { bg: "#101820", fg: "#ffe040" });
  b.lamp("tx", [0, 2.8, 4], "#e8f0f8", 0.2, 8, true);
  b.lamp("tx", [0, 2.8, 10], "#e0e8f0", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku5", [2.4, 0, 9.5], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu3", [0, 0, 12.2], { ...fig, cloth: "#101418", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
