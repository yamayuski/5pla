import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道のカーブと、路肩の退避所（x=-3〜3, z=0〜12）。ガードレール guardrail, 花束 hanataba, 缶コーヒー kan, 反射鏡 mirror2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c40");
  const wall = b.mat("#4c5258");
  const ceil = b.mat("#181a1e");
  b.room("gc2", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("guardrail", b.box("guardrail", [2.4, 0.5, 0.1], [-1.0, 0.7, 3], b.mat("#c0c0c0")));
  b.register("hanataba", b.box("hanataba", [0.3, 0.4, 0.2], [2.4, 0.2, 5], b.mat("#e0e0f0")));
  b.register("kan", b.box("kan", [0.1, 0.15, 0.1], [-2.5, 0.95, 7.5], b.mat("#604030")));
  b.register("mirror2", b.box("mirror2", [0.5, 0.5, 0.05], [2.7, 1.8, 9], b.mat("#d0a030")));
  b.sign("gc2-s", ["退避所", "山道　カーブ　事故多発"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#282c30", fg: "#fff0d0" });
  b.lamp("gc2", [0, 2.4, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("gc2", [0, 2.4, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guard-onna", [-1.6, 0, 9.6], { ...fig, cloth: "#e0e0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("guard-onna2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
