import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 座禅堂（x=-3〜3, z=0〜12）。座禅の座布団 zabuton、警策 keisaku、線香 kou、鐘 kane2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3022");
  const wall = b.mat("#8a7858");
  const ceil = b.mat("#5a4830");
  b.room("zz", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241810"), { locked: true, interactive: false });
  b.register("zabuton", b.box("zabuton", [0.7, 0.15, 0.7], [-2.0, 0.08, 4], b.mat("#383028")));
  b.register("keisaku", b.box("keisaku", [0.08, 0.08, 1.0], [2.5, 0.9, 5.5], b.mat("#6a4a28")));
  b.register("kou", b.cylinder("kou", 0.2, 0.3, [0, 0.8, 8], b.mat("#584830")));
  b.register("kane2", b.cylinder("kane2", 0.3, 0.45, [-2.4, 1.2, 10], b.mat("#a89050")));
  b.sign("zz-s", ["座禅堂", "私語　禁止"], [0.8, 0.4], [0, 2.4, 11.9], Math.PI, { bg: "#100804", fg: "#e8d8a8" });
  b.lamp("zz", [0, 2.7, 4], "#ffd090", 0.1, 6, true);
  b.lamp("zz", [0, 2.7, 9], "#ffc880", 0.09, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("souryo", [1.8, 0, 8.5], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shuso", [0, 0, 10.8], { ...fig, cloth: "#201810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
