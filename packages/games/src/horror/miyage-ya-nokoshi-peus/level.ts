import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅先のホテルの客室（x=-2.5〜2.5, z=0〜12）。お土産袋 fukuro, 机 tsukue2, クローゼット closet3, バスルームの戸 bath, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b8a0");
  const wall = b.mat("#8a7858");
  const ceil = b.mat("#a89870");
  b.room("my", [0, 0, 6.0], 5, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("fukuro", b.box("fukuro", [0.8, 0.6, 0.5], [-1.6, 0.3, 4], b.mat("#c04050")));
  b.register("tsukue2", b.box("tsukue2", [1.2, 0.8, 0.6], [1.6, 0.4, 5.5], b.mat("#6a4a30")));
  b.register("closet3", b.box("closet3", [1.4, 2.2, 0.6], [-1.5, 1.1, 8], b.mat("#7a6a50")));
  b.register("bath", b.box("bath", [0.9, 2.0, 0.1], [1.5, 1.0, 10.5], b.mat("#c8c0b0")));
  b.sign("my-s", ["客室", "チェックアウト　十時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08a5a", fg: "#ffffff" });
  b.lamp("my", [0, 2.5, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("my", [0, 2.5, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miyage", [0, 0, 9.4], { ...fig, cloth: "#3a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("miyage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
