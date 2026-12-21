import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 休日夜間診療所の待合室（x=-3〜3, z=0〜11）。電光掲示板 keijiban、受付 uketsuke、長椅子 benchK、診察室の扉 shinsatsuD、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c8");
  const wall = b.mat("#e0e8e8");
  const ceil = b.mat("#8a9494");
  b.room("kc2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202828"), { locked: true, interactive: false });
  b.register("keijiban", b.box("keijiban", [1.2, 0.5, 0.1], [0, 2.3, 3], b.mat("#101010")));
  b.register("uketsuke", b.box("uketsuke", [1.8, 1.0, 0.6], [-1.6, 0.5, 4.5], b.mat("#90a0a0")));
  b.register("benchK", b.box("benchK", [2.0, 0.5, 0.5], [1.8, 0.25, 6], b.mat("#486078")));
  b.register("shinsatsuD", b.box("shinsatsuD", [1.0, 2.0, 0.1], [0, 1.0, 10.8], b.mat("#d0d8d8")));
  b.sign("kc2-s", ["診療所", "休日　夜間診療"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#408080", fg: "#ffffff" });
  b.lamp("kc2", [0, 2.5999999999999996, 3.3], "#f0ffff", 0.09, 6, true);
  b.lamp("kc2", [0, 2.5999999999999996, 7.699999999999999], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanjaK", [1.6, 0, 7.4], { ...fig, cloth: "#a0a8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanjaK2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
