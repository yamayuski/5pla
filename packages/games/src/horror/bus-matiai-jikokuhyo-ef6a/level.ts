import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間のバス待合所（x=-3〜3, z=0〜10）。時刻表 jikoku, ベンチ bench, 運賃表 unchin, 自販機 jihanki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#22221e");
  b.room("bm", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.7, 0.9, 0.05], [-2.9, 1.5, 3], b.mat("#e0e0d0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.4], [2.3, 0.25, 4.8], b.mat("#705840")));
  b.register("unchin", b.box("unchin", [0.9, 0.5, 0.05], [-2.9, 1.8, 7], b.mat("#d8d0b0")));
  b.register("jihanki", b.box("jihanki", [0.6, 1.4, 0.5], [2.5, 0.7, 8.5], b.mat("#c04040")));
  b.sign("bm-s", ["待合所", "最終便　二十三時五十九分"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303830", fg: "#e8f4e0" });
  b.lamp("bm", [0, 2.3, 3.0], "#d0e0c8", 0.09, 6, true);
  b.lamp("bm", [0, 2.3, 7.0], "#d0e0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bus-hito", [1.6, 0, 7.4], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bus-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
