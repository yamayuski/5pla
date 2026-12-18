import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コインランドリー店内（x=-2.5〜2.5, z=0〜11）。乾燥機 kansouki, 洗濯機列 sentakuki, 両替機 ryogae, 畳み台 tatami, 店の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c8");
  const wall = b.mat("#d0d8d8");
  const ceil = b.mat("#585c5c");
  b.room("sg2", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kansouki", b.box("kansouki", [0.8, 1.0, 0.8], [-2.0, 0.5, 3], b.mat("#e0e0e0")));
  b.register("sentakuki", b.box("sentakuki", [0.8, 1.0, 3.0], [2.0, 0.5, 6], b.mat("#d0d0d0")));
  b.register("ryogae", b.box("ryogae", [0.4, 1.2, 0.4], [-2.2, 0.6, 7], b.mat("#608090")));
  b.register("tatami", b.box("tatami", [1.6, 0.8, 0.8], [1.0, 0.4, 9], b.mat("#b0a090")));
  b.sign("sg2-s", ["コインランドリー", "乾燥中の　機械には　触れないでください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#204050", fg: "#f0fcff" });
  b.lamp("sg2", [0, 2.5999999999999996, 3.3], "#f0f8f8", 0.09, 6, true);
  b.lamp("sg2", [0, 2.5999999999999996, 7.699999999999999], "#f0f8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg2-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg2-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
