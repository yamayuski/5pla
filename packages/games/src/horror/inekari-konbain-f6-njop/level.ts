import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の田んぼ（x=-4〜4, z=0〜16）。コンバイン combine, 稲の島 shima, 農道の標識 hyoushiki, 稲架 haze, 農道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a40");
  const wall = b.mat("#7a7a50");
  const ceil = b.mat("#3a3a24");
  b.room("ik2", [0, 0, 8.0], 8, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040402"), { locked: true, interactive: false });
  b.register("combine", b.box("combine", [1.6, 1.8, 3.0], [-2.5, 0.9, 3], b.mat("#c04020")));
  b.register("shima", b.box("shima", [1.2, 1.6, 1.2], [1.0, 0.8, 9], b.mat("#a09848")));
  b.register("hyoushiki", b.box("hyoushiki", [0.5, 0.5, 0.05], [3.2, 1.4, 6], b.mat("#d0d0b0")));
  b.register("haze", b.box("haze", [2.0, 2.0, 0.2], [-3.0, 1.0, 12], b.mat("#7a6a40")));
  b.sign("ik2-s", ["田んぼ", "刈り取り中　（夜間作業　注意）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#505030", fg: "#f8f0c0" });
  b.lamp("ik2", [0, 3.8, 4.8], "#fff0c0", 0.09, 6, true);
  b.lamp("ik2", [0, 3.8, 11.2], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ik2-hito", [1.0, 0, 11.0], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ik2-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
