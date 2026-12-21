import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 能楽堂の舞台と橋掛かり（x=-3〜3, z=0〜13）。舞台の松 matsu, 能面の棚 men, 鼓 tsuzumi, 橋掛かり hashi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a28");
  const wall = b.mat("#5a4a38");
  const ceil = b.mat("#241a10");
  b.room("nh", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("matsu", b.box("matsu", [0.1, 2.2, 0.1], [-2.6, 1.1, 3], b.mat("#2a4a2a")));
  b.register("men", b.box("men", [1.4, 1.0, 0.4], [2.5, 1.4, 5], b.mat("#503828")));
  b.register("tsuzumi", b.box("tsuzumi", [0.4, 0.4, 0.4], [-1.5, 0.2, 7.5], b.mat("#a04030")));
  b.register("hashi", b.box("hashi", [1.6, 0.1, 3.0], [0, 0.05, 10], b.mat("#705030")));
  b.sign("nh-s", ["能楽堂", "面を　着ける者　以外　舞台に　上がるべからず"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#382818", fg: "#ffe8c0" });
  b.lamp("nh", [0, 3.4, 3.9], "#ffe0a0", 0.09, 6, true);
  b.lamp("nh", [0, 3.4, 9.1], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nh-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nh-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
