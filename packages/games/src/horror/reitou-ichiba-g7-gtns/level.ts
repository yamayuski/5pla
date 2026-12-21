import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冷凍倉庫の通路（x=-2〜2, z=0〜15）。冷気ファン fan, 霜の壁 shimo, 温度計 ondo, 木箱の山 hako, 非常扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0b8c8");
  const wall = b.mat("#b0c8d8");
  const ceil = b.mat("#506070");
  b.room("rt", [0, 0, 7.5], 4, 15, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("fan", b.box("fan", [0.8, 0.8, 0.5], [0, 3.0, 3], b.mat("#808890")));
  b.register("shimo", b.box("shimo", [0.3, 2.0, 3.0], [-1.9, 1.0, 6], b.mat("#e0f0ff")));
  b.register("ondo", b.box("ondo", [0.3, 0.4, 0.1], [1.9, 1.4, 9], b.mat("#e0e0c0")));
  b.register("hako", b.box("hako", [1.2, 1.2, 1.2], [1.2, 0.6, 11], b.mat("#907050")));
  b.sign("rt-s", ["冷凍倉庫", "庫内作業は　三十分以内"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#305870", fg: "#e8f8ff" });
  b.lamp("rt", [0, 3.1999999999999997, 4.5], "#d0f0ff", 0.09, 6, true);
  b.lamp("rt", [0, 3.1999999999999997, 10.5], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rt-hito", [0.0, 0, 13.6], { ...fig, cloth: "#04080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rt-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
