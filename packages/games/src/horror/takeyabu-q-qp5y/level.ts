import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 竹やぶの細道（x=-2〜2, z=0〜15）。道標 dohyo, 竹の束 take, 古い草履 zori, 切り株 kirikabu, 抜け道の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a3a");
  const wall = b.mat("#364430");
  const ceil = b.mat("#161e12");
  b.room("ty", [0, 0, 7.5], 4, 15, 5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("dohyo", b.box("dohyo", [0.3, 1.2, 0.1], [-1.4, 0.6, 3], b.mat("#8a7a50")));
  b.register("take", b.box("take", [0.3, 2.0, 0.3], [1.5, 1.0, 6], b.mat("#5a7a3a")));
  b.register("zori", b.box("zori", [0.3, 0.05, 0.15], [-0.6, 0.03, 9], b.mat("#a08050")));
  b.register("kirikabu", b.box("kirikabu", [0.6, 0.4, 0.6], [1.2, 0.2, 11.5], b.mat("#6a5030")));
  b.sign("ty-s", ["竹やぶ", "この先　近道　戻れません"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#161e12", fg: "#b0d098" });
  b.lamp("ty", [0, 4.8, 4.5], "#b0d098", 0.09, 6, true);
  b.lamp("ty", [0, 4.8, 10.5], "#b0d098", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ty-hito", [0.0, 0, 13.4], { ...fig, cloth: "#040802", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ty-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
