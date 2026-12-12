import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道のバス停の待合小屋（x=-3〜3, z=0〜12）。時刻表 jikoku, ベンチ bench1, 自販機 jihan4, 落ち葉の山 ochiba, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4438");
  const wall = b.mat("#4c5648");
  const ceil = b.mat("#1c2418");
  b.room("tb", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#05080a"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.6, 0.8, 0.05], [-2.8, 1.4, 3], b.mat("#e0d8c0")));
  b.register("bench1", b.box("bench1", [1.6, 0.5, 0.5], [1.8, 0.25, 4], b.mat("#6a5030")));
  b.register("jihan4", b.box("jihan4", [0.8, 1.8, 0.7], [-2.4, 0.9, 8], b.mat("#2060a0")));
  b.register("ochiba", b.box("ochiba", [1.0, 0.4, 1.0], [2.4, 0.2, 9], b.mat("#8a6a30")));
  b.sign("tb-s", ["待合小屋", "最終　二十二時四十分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304830", fg: "#f0ffe0" });
  b.lamp("tb", [0, 2.5, 3.5999999999999996], "#d0e8b0", 0.09, 6, true);
  b.lamp("tb", [0, 2.5, 8.399999999999999], "#d0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bus-hito", [1.6, 0, 9.6], { ...fig, cloth: "#c0c8b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bus-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
