import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションの屋上（x=-4〜4, z=0〜14）。貯水タンク tank, 梯子 hashigo, 室外機 shitsugaiki, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#60646a");
  const wall = b.mat("#4a4e54");
  const ceil = b.mat("#383c42");
  b.room("kt", [0, 0, 7.0], 8, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [2.0, 2.5, 2.0], [-2.5, 1.25, 6], b.mat("#808890")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [-1.2, 1.2, 6], b.mat("#908070")));
  b.register("shitsugaiki", b.box("shitsugaiki", [1.0, 0.9, 0.5], [3.0, 0.45, 4], b.mat("#a0a4a8")));
  b.register("tesuri", b.box("tesuri", [2.0, 0.9, 0.1], [1.0, 0.45, 12], b.mat("#707478")));
  b.sign("kt-s", ["屋上", "点検中　貯水タンクには　近づかないでください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#404850", fg: "#e8f0ff" });
  b.lamp("kt", [0, 3.0, 4.2], "#c8d8ff", 0.09, 6, true);
  b.lamp("kt", [0, 3.0, 9.799999999999999], "#c8d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 12.2], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
