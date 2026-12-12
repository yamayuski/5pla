import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 整備室（x=-3〜3, z=0〜12）。折り畳み台 tatami, 傘体 kasa, 吊り紐 himo, 検査札 kensa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6c58");
  const wall = b.mat("#8a8c78");
  const ceil = b.mat("#343628");
  b.room("pr", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0c08"), { locked: true, interactive: false });
  b.register("tatami", b.box("tatami", [1.0, 0.9, 3.0], [-1.6, 0.45, 4], b.mat("#a0a090")));
  b.register("kasa", b.box("kasa", [1.0, 0.8, 1.0], [2.3, 0.4, 5], b.mat("#e0d890")));
  b.register("himo", b.box("himo", [0.1, 2.0, 0.1], [-2.7, 1.0, 8], b.mat("#c8c0a0")));
  b.register("kensa", b.box("kensa", [0.4, 0.2, 0.05], [2.8, 1.6, 9], b.mat("#e0e0d0")));
  b.sign("pr-s", ["整備室", "検査待ち　開封禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#807840", fg: "#ffffff" });
  b.lamp("pr", [0, 3.1999999999999997, 3.5999999999999996], "#f0f0c8", 0.09, 6, true);
  b.lamp("pr", [0, 3.1999999999999997, 8.399999999999999], "#f0f0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rakkasan", [1.6, 0, 9.8], { ...fig, cloth: "#483c20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rakkasan2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
