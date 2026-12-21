import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間救急外来（x=-2〜2, z=0〜12）。受付 uketsuke2、診察室の扉 shinsatsu、カルテ棚 karute、点滴台 tentekidai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d4d0");
  const wall = b.mat("#e8f0ec");
  const ceil = b.mat("#a0aca8");
  b.room("sh", [0, 0, 6.0], 4, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c3430"), { locked: true, interactive: false });
  b.register("uketsuke2", b.box("uketsuke2", [1.4, 1.0, 0.6], [-1.2, 0.5, 3], b.mat("#a0b0b0")));
  b.register("shinsatsu", b.box("shinsatsu", [1.0, 2.0, 0.1], [0, 1.0, 11.8], b.mat("#8090a0")));
  b.register("karute", b.box("karute", [0.6, 1.6, 1.4], [1.6, 0.8, 6], b.mat("#d0d8d8")));
  b.register("tentekidai", b.box("tentekidai", [0.1, 1.8, 0.1], [-1.7, 0.9, 8], b.mat("#c0c0c0")));
  b.sign("sh-s", ["救急外来", "診察中　お待ちください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d03030", fg: "#ffffff" });
  b.lamp("sh", [0, 2.4, 3.5999999999999996], "#e8fff8", 0.09, 6, true);
  b.lamp("sh", [0, 2.4, 8.399999999999999], "#e8fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kangoshi", [0.4, 0, 9.6], { ...fig, cloth: "#d8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kangoshi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
