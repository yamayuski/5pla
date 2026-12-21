import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の銀杏並木と、管理用の道具小屋（x=-3〜3, z=0〜12）。竹箒 houki, 落ち葉の山 ochiba, 一輪車 ichirin, 街灯 gaitou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a38");
  const wall = b.mat("#7a7a44");
  const ceil = b.mat("#2a2a14");
  b.room("ic", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("houki", b.box("houki", [0.1, 1.4, 0.1], [-2.4, 0.7, 3], b.mat("#a08050")));
  b.register("ochiba", b.box("ochiba", [1.2, 0.5, 1.0], [2.2, 0.25, 5], b.mat("#d0a020")));
  b.register("ichirin", b.box("ichirin", [0.7, 0.4, 1.0], [-2.2, 0.2, 7.5], b.mat("#608060")));
  b.register("gaitou", b.box("gaitou", [0.2, 2.4, 0.2], [2.6, 1.2, 9.5], b.mat("#404040")));
  b.sign("ic-s", ["道具小屋", "落ち葉　四十五リットル袋　十二枚"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#484820", fg: "#fff4c0" });
  b.lamp("ic", [0, 2.8, 3.5999999999999996], "#ffe090", 0.09, 6, true);
  b.lamp("ic", [0, 2.8, 8.399999999999999], "#ffe090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ichou-hito", [1.6, 0, 9.2], { ...fig, cloth: "#201c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ichou-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
