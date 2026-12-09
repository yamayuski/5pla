import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 献血ルーム（x=-4〜4, z=0〜11）。受付 reception、問診票 form、ベッド bed、血液バッグ bag、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d4d8");
  const wall = b.mat("#f0f0ec");
  const ceil = b.mat("#f8f8f4");
  b.room("donor", [0, 0, 5.5], 8, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#c04040"), { locked: true, interactive: false });
  b.register("reception", b.box("reception", [2.0, 1.0, 0.6], [-2.5, 0.5, 3], b.mat("#e8e8e4")));
  b.register("form", b.box("form", [0.4, 0.05, 0.3], [-2.5, 1.0, 3.3], b.mat("#ffffff")));
  b.register("bed", b.box("bed", [0.9, 0.5, 2.0], [2.5, 0.25, 7], b.mat("#c8d8e8")));
  b.register("bag", b.box("bag", [0.3, 0.45, 0.06], [3.5, 1.5, 7], b.mat("#8a0a10")));
  b.sign("wait", ["お待ちの方", "０名"], [0.9, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#103050", fg: "#ffffff" });
  b.lamp("donor", [-1, 2.5, 4], "#f4fcff", 0.3, 8, true);
  b.lamp("donor", [1, 2.5, 8], "#eef8ff", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nurse", [0, 0, 10], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("donor", [2.5, 0, 9], { ...fig, cloth: "#400808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
