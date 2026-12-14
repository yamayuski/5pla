import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いコインロッカー室（x=-3〜3, z=0〜12）。ロッカー壁 locker, 13番ロッカー loc13, ベンチ bench, 時刻表 jikoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#808878");
  const ceil = b.mat("#383c34");
  b.room("cl", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050605"), { locked: true, interactive: false });
  b.register("locker", b.box("locker", [4.0, 2.0, 0.5], [0, 1.0, 0.5], b.mat("#8a9a8a")));
  b.register("loc13", b.box("loc13", [0.5, 0.6, 0.1], [1.0, 1.2, 0.8], b.mat("#6a7a6a")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [-2.0, 0.25, 6], b.mat("#6a5a40")));
  b.register("jikoku", b.box("jikoku", [0.8, 0.5, 0.05], [2.9, 2.0, 8], b.mat("#202020")));
  b.sign("cl-s", ["駅のロッカー室", "ご利用　最大　二十四時間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#50584c", fg: "#e8fff0" });
  b.lamp("cl", [0, 2.8, 3.5999999999999996], "#d8f0e0", 0.09, 6, true);
  b.lamp("cl", [0, 2.8, 8.399999999999999], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cl-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cl-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
