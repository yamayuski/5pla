import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の縁側と庭（x=-3〜3, z=0〜12）。お供えの台 osonae, ススキの花瓶 susuki, 縁側の座布団 zabuton, 庭の灯籠 toro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a50");
  const wall = b.mat("#6a6a72");
  const ceil = b.mat("#2a2a30");
  b.room("td", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("osonae", b.box("osonae", [0.8, 0.5, 0.8], [-2.0, 0.25, 4], b.mat("#8a6a40")));
  b.register("susuki", b.box("susuki", [0.3, 0.8, 0.3], [2.2, 0.4, 4], b.mat("#c0a070")));
  b.register("zabuton", b.box("zabuton", [0.6, 0.1, 0.6], [2.4, 0.05, 7.5], b.mat("#a04040")));
  b.register("toro", b.box("toro", [0.5, 1.2, 0.5], [-2.4, 0.6, 9], b.mat("#8a8a88")));
  b.sign("td-s", ["縁側", "十五夜　お月見"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a09040", fg: "#202020" });
  b.lamp("td", [0, 2.8, 3.5999999999999996], "#e8e8ff", 0.09, 6, true);
  b.lamp("td", [0, 2.8, 8.399999999999999], "#e8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsukibito", [-1.6, 0, 9.8], { ...fig, cloth: "#d8d8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsukibito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
