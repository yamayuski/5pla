import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 野球場のベンチ裏（x=-3〜3, z=0〜12）。ロッカー locker4, バット立て bat, スコアボード score, ベンチ bench4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c54");
  const wall = b.mat("#787c74");
  const ceil = b.mat("#383c34");
  b.room("yb", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e0a"), { locked: true, interactive: false });
  b.register("locker4", b.box("locker4", [0.5, 1.8, 1.6], [-2.8, 0.9, 4], b.mat("#406040")));
  b.register("bat", b.box("bat", [0.6, 0.9, 0.4], [2.4, 0.45, 4], b.mat("#8a6a40")));
  b.register("score", b.box("score", [1.4, 0.8, 0.1], [0, 2.0, 0.5], b.mat("#204020")));
  b.register("bench4", b.box("bench4", [1.8, 0.5, 0.5], [2.2, 0.25, 8], b.mat("#8a7a50")));
  b.sign("yb-s", ["ベンチ裏", "ナイター終了　消灯のこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406040", fg: "#ffffff" });
  b.lamp("yb", [0, 2.5999999999999996, 3.5999999999999996], "#f0f0c0", 0.09, 6, true);
  b.lamp("yb", [0, 2.5999999999999996, 8.399999999999999], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("senshu", [1.4, 0, 9.4], { ...fig, cloth: "#303830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("senshu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
