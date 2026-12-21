import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農家の土間と軒下（x=-3〜3, z=0〜11）。柿の縄 nawa, 縁側 engawa, 竹の籠 kago, 祖母の写真 shashin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5038");
  const wall = b.mat("#806048");
  const ceil = b.mat("#30241a");
  b.room("kg", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("nawa", b.box("nawa", [2.4, 0.1, 0.1], [-1.4, 2.0, 2.6], b.mat("#8a6a40")));
  b.register("engawa", b.box("engawa", [2.4, 0.4, 0.9], [2.4, 0.2, 4.6], b.mat("#7a5a38")));
  b.register("kago", b.box("kago", [0.8, 0.5, 0.8], [-2.2, 0.25, 7], b.mat("#a08050")));
  b.register("shashin", b.box("shashin", [0.3, 0.4, 0.05], [2.6, 1.5, 9], b.mat("#d0c8b0")));
  b.sign("kg-s", ["農家", "干し柿　三十二個"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#ffe8c8" });
  b.lamp("kg", [0, 2.5, 3.3], "#ffb870", 0.09, 6, true);
  b.lamp("kg", [0, 2.5, 7.699999999999999], "#ffb870", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaki-obaa", [-1.7, 0, 8.8], { ...fig, cloth: "#382c24", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaki-obaa2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
