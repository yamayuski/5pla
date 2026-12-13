import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 炭鉱資料館の疑似坑道（x=-3〜3, z=0〜13）。ヘルメット herumetto, ランプ lamp, 台車 daisha, 安全灯札 anzen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4640");
  const wall = b.mat("#5a5650");
  const ceil = b.mat("#1c1a18");
  b.room("ts", [0, 0, 6.5], 6, 13, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("herumetto", b.box("herumetto", [0.35, 0.2, 0.35], [-2.5, 1.0, 3], b.mat("#c0a040")));
  b.register("lamp", b.box("lamp", [0.2, 0.3, 0.2], [2.5, 1.2, 5], b.mat("#808060")));
  b.register("daisha", b.box("daisha", [0.9, 0.5, 1.4], [-2.2, 0.25, 8], b.mat("#505048")));
  b.register("anzen", b.box("anzen", [0.4, 0.5, 0.05], [2.9, 1.5, 10.5], b.mat("#e0d8b8")));
  b.sign("ts-s", ["坑道入口", "入坑者　全員　確認"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#302c28", fg: "#fff0c0" });
  b.lamp("ts", [0, 2.1999999999999997, 3.9], "#ffc860", 0.09, 6, true);
  b.lamp("ts", [0, 2.1999999999999997, 9.1], "#ffc860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tanko-hito", [-1.4, 0, 10], { ...fig, cloth: "#0c0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tanko-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
