import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山岳観測小屋（x=-3〜3, z=0〜11）。積雪計 sekisetsu, 気温記録 kion, 無線機 musenki, ストーブ stove2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586068");
  const wall = b.mat("#707880");
  const ceil = b.mat("#2c3238");
  b.room("sk2", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0e"), { locked: true, interactive: false });
  b.register("sekisetsu", b.box("sekisetsu", [0.3, 1.8, 0.3], [-2.6, 0.9, 3], b.mat("#b0b0a0")));
  b.register("kion", b.box("kion", [0.5, 0.4, 0.05], [2.8, 1.5, 4.5], b.mat("#d8d4c0")));
  b.register("musenki", b.box("musenki", [0.7, 0.5, 0.4], [-2.4, 0.9, 7], b.mat("#303830")));
  b.register("stove2", b.box("stove2", [0.5, 0.8, 0.5], [2.4, 0.4, 8.5], b.mat("#505050")));
  b.sign("sk2-s", ["観測小屋", "積雪　一メートル　八十"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#385060", fg: "#f0faff" });
  b.lamp("sk2", [0, 2.4, 3.3], "#d8f0ff", 0.09, 6, true);
  b.lamp("sk2", [0, 2.4, 7.699999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-mochi", [1.5, 0, 8.4], { ...fig, cloth: "#e8f0f8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-mochi2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
