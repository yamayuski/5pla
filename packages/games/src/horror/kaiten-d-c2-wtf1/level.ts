import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂駅のホームとゴンドラ（x=-2〜2, z=0〜12）。ゴンドラ gondola, 運行表 unkou, 券売機 baiki, 安全バー bar, 駅舎の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606c78");
  const wall = b.mat("#708088");
  const ceil = b.mat("#242c34");
  b.room("kd", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("gondola", b.box("gondola", [1.6, 2.0, 2.4], [-1.0, 1.0, 4], b.mat("#a02020")));
  b.register("unkou", b.box("unkou", [0.8, 0.6, 0.1], [1.9, 1.6, 7], b.mat("#204060")));
  b.register("baiki", b.box("baiki", [0.5, 1.2, 0.4], [-1.7, 0.6, 8], b.mat("#808080")));
  b.register("bar", b.box("bar", [3.0, 0.1, 0.1], [0.0, 1.0, 10], b.mat("#d0b020")));
  b.sign("kd-s", ["山頂駅", "最終便の　乗車定員は　一名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203040", fg: "#e8f4ff" });
  b.lamp("kd", [0, 2.5999999999999996, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("kd", [0, 2.5999999999999996, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 10.4], { ...fig, cloth: "#040608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
