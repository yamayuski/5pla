import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 機関車庫の運転台付近（x=-3〜3, z=0〜13）。ボイラー boiler, 圧力計 atsu, 石炭箱 sekitan, 汽笛の紐 kiteki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3430");
  const wall = b.mat("#241e1a");
  const ceil = b.mat("#2a2420");
  b.room("sr", [0, 0, 6.5], 6, 13, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020101"), { locked: true, interactive: false });
  b.register("boiler", b.box("boiler", [1.4, 1.6, 2.4], [0, 0.8, 4], b.mat("#2a2a2e")));
  b.register("atsu", b.box("atsu", [0.4, 0.4, 0.1], [-1.0, 1.6, 2.2], b.mat("#c0b080")));
  b.register("sekitan", b.box("sekitan", [1.2, 0.7, 1.0], [-2.3, 0.35, 7], b.mat("#101010")));
  b.register("kiteki", b.box("kiteki", [0.1, 1.2, 0.1], [2.5, 2.0, 9], b.mat("#a09060")));
  b.sign("sr-s", ["機関車庫", "火を　落としたまま　立入禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#604020", fg: "#ffe0b0" });
  b.lamp("sr", [0, 3.5999999999999996, 3.9], "#ffa860", 0.09, 6, true);
  b.lamp("sr", [0, 3.5999999999999996, 9.1], "#ffa860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 11.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
