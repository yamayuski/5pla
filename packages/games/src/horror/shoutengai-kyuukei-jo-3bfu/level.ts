import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後のアーケード商店街（x=-3〜3, z=0〜12）。公衆電話 koushu, シャッター shutter2, 街灯 gaitou2, 自販機 jihanki5, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a48");
  const wall = b.mat("#3a3a38");
  const ceil = b.mat("#2a2a28");
  b.room("st2", [0, 0, 6.0], 6, 12, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#03030a"), { locked: true, interactive: false });
  b.register("koushu", b.box("koushu", [0.5, 1.4, 0.5], [-2.4, 0.7, 4], b.mat("#30a050")));
  b.register("shutter2", b.box("shutter2", [2.0, 2.4, 0.1], [1.5, 1.2, 3], b.mat("#8a8a8a")));
  b.register("gaitou2", b.box("gaitou2", [0.2, 3.0, 0.2], [2.6, 1.5, 6], b.mat("#3a3a3a")));
  b.register("jihanki5", b.box("jihanki5", [0.8, 1.8, 0.8], [-2.4, 0.9, 8], b.mat("#a03030")));
  b.sign("st2-s", ["アーケード", "閉店　十九時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a6a3a", fg: "#ffffff" });
  b.lamp("st2", [0, 4.3, 3.5999999999999996], "#e0c080", 0.09, 6, true);
  b.lamp("st2", [0, 4.3, 8.399999999999999], "#e0c080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenshu", [1.6, 0, 9.6], { ...fig, cloth: "#2a2a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tenshu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
