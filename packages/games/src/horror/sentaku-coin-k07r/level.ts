import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コインランドリー（x=-3〜3, z=0〜9）。乾燥機 kansouki、洗濯機 sentakuki、折り畳み台 tatami、両替機 ryougae、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#e8f0f0");
  const ceil = b.mat("#a0a8a8");
  b.room("sc", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c3434"), { locked: true, interactive: false });
  b.register("kansouki", b.box("kansouki", [1.6, 1.6, 0.8], [-2.0, 0.8, 3.5], b.mat("#c0c8d0")));
  b.register("sentakuki", b.box("sentakuki", [1.6, 1.0, 0.8], [2.0, 0.5, 5], b.mat("#a0a8b0")));
  b.register("tatami", b.box("tatami", [1.4, 0.9, 0.7], [0, 0.45, 6], b.mat("#808890")));
  b.register("ryougae", b.box("ryougae", [0.6, 1.2, 0.4], [-2.5, 0.6, 8], b.mat("#406080")));
  b.sign("sc-s", ["コインランドリー", "二十四時間　営業"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2080c0", fg: "#ffffff" });
  b.lamp("sc", [0, 2.4, 2.6999999999999997], "#f0ffff", 0.09, 6, true);
  b.lamp("sc", [0, 2.4, 6.3], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fujin3", [1.6, 0, 7.8], { ...fig, cloth: "#d0d0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fujin4", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
