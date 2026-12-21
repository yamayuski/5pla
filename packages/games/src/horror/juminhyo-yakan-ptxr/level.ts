import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 区役所の夜間窓口（x=-3〜3, z=0〜11）。発券機 hakkenki、窓口 madoguchi、書類棚 shorui、待合椅子 isu7、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a898");
  const wall = b.mat("#c8c8b8");
  const ceil = b.mat("#78786a");
  b.room("jm", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2c24"), { locked: true, interactive: false });
  b.register("hakkenki", b.box("hakkenki", [0.5, 1.2, 0.5], [-2.5, 0.6, 2.5], b.mat("#506070")));
  b.register("madoguchi", b.box("madoguchi", [2.0, 1.0, 0.6], [1.6, 0.5, 7.5], b.mat("#808878")));
  b.register("shorui", b.box("shorui", [0.5, 1.8, 1.4], [-2.7, 0.9, 6.5], b.mat("#907850")));
  b.register("isu7", b.box("isu7", [1.6, 0.5, 0.5], [-1.8, 0.25, 4.5], b.mat("#385078")));
  b.sign("jm-s", ["夜間窓口", "ただいまの受付　　番"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a6a6a", fg: "#ffffff" });
  b.lamp("jm", [0, 2.5999999999999996, 3.3], "#f0f0d0", 0.09, 6, true);
  b.lamp("jm", [0, 2.5999999999999996, 7.699999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokuin", [0.8, 0, 8.6], { ...fig, cloth: "#404858", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokuin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
