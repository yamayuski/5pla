import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の研究棟の廊下（x=-2〜2, z=0〜18）。研究室の扉 kenkyu, コピー機 copy, 掲示板 keiji2, 自販機コーナー corner, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a0");
  const wall = b.mat("#b0b8b0");
  const ceil = b.mat("#505850");
  b.room("kr", [0, 0, 9.0], 4, 18, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("kenkyu", b.box("kenkyu", [0.2, 2.0, 1.0], [1.9, 1.0, 5], b.mat("#8a6a40")));
  b.register("copy", b.box("copy", [0.8, 1.0, 0.6], [-1.5, 0.5, 8], b.mat("#b0b0b0")));
  b.register("keiji2", b.box("keiji2", [1.0, 0.8, 0.05], [0, 1.7, 17.8], b.mat("#a08050")));
  b.register("corner", b.box("corner", [0.6, 1.8, 0.5], [-1.6, 0.9, 12], b.mat("#5070a0")));
  b.sign("kr-s", ["研究棟", "卒論提出　本日　午前九時　（延長は　ありません）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#c02020", fg: "#fff8f0" });
  b.lamp("kr", [0, 2.8, 5.3999999999999995], "#e0f0ff", 0.09, 6, true);
  b.lamp("kr", [0, 2.8, 12.6], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 16.4], { ...fig, cloth: "#05080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
