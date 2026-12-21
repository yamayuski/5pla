import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中央制御室（x=-3〜3, z=0〜10）。モニター壁 monitor, 操作卓 sousa, 警報盤 keihou, 作業靴の棚 kutsu, 管理棟の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#808878");
  const ceil = b.mat("#383830");
  b.room("gs", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [2.0, 1.0, 0.1], [0.0, 1.6, 9.0], b.mat("#101810")));
  b.register("sousa", b.box("sousa", [1.6, 0.8, 0.7], [-1.0, 0.4, 4.0], b.mat("#505850")));
  b.register("keihou", b.box("keihou", [0.8, 1.0, 0.2], [2.8, 1.4, 5.5], b.mat("#a03020")));
  b.register("kutsu", b.box("kutsu", [1.0, 0.8, 0.4], [-2.5, 0.4, 7.0], b.mat("#403830")));
  b.sign("gs-s", ["制御室", "ピット内　作業員　無し　確認済"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#305030", fg: "#e0ffd0" });
  b.lamp("gs", [0, 2.5999999999999996, 3.0], "#d0e8c0", 0.09, 6, true);
  b.lamp("gs", [0, 2.5999999999999996, 7.0], "#d0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gs-hito", [0.0, 0, 8.4], { ...fig, cloth: "#0a0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gs-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
