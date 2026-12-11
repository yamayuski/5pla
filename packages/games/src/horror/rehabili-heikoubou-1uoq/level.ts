import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** リハビリテーション室（x=-3〜3, z=0〜11）。平行棒 heikou、歩行器 hokouki、ベッド bed7、体重計 taiju、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d0");
  const wall = b.mat("#eef0ea");
  const ceil = b.mat("#b0b8b0");
  b.room("rh", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303838"), { locked: true, interactive: false });
  b.register("heikou", b.box("heikou", [0.6, 0.9, 3.0], [-2.2, 0.45, 4], b.mat("#a0a8b0")));
  b.register("hokouki", b.box("hokouki", [0.6, 0.8, 0.5], [2.2, 0.4, 3], b.mat("#808890")));
  b.register("bed7", b.box("bed7", [1.0, 0.5, 2.0], [2.2, 0.25, 7], b.mat("#d8e0e8")));
  b.register("taiju", b.box("taiju", [0.5, 0.1, 0.5], [-2.2, 0.05, 8.5], b.mat("#c0c0b8")));
  b.sign("rh-s", ["リハビリ室", "夜間使用禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c04040", fg: "#ffffff" });
  b.lamp("rh", [0, 2.5999999999999996, 3.3], "#f0fff8", 0.09, 6, true);
  b.lamp("rh", [0, 2.5999999999999996, 7.699999999999999], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja3", [-1.8, 0, 9.4], { ...fig, cloth: "#a8c0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja4", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
