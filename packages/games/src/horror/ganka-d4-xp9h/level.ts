import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 眼科の暗室（x=-1.5〜1.5, z=0〜11）。視野計 shiyake, 視力表 hyou, ボタン botan, 診察椅子 isu。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3438");
  const wall = b.mat("#242c30");
  const ceil = b.mat("#181c20");
  b.room("ga", [0, 0, 5.5], 3, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("shiyake", b.box("shiyake", [0.8, 0.7, 0.8], [0, 0.4, 3], b.mat("#506068")));
  b.register("hyou", b.box("hyou", [0.1, 0.9, 0.7], [-1.45, 1.4, 5], b.mat("#e8e8e8")));
  b.register("botan", b.box("botan", [0.2, 0.1, 0.2], [1.2, 0.9, 7.5], b.mat("#c03030")));
  b.register("isu", b.box("isu", [0.6, 0.5, 0.6], [-1.0, 0.25, 9], b.mat("#303840")));
  b.sign("ga-s", ["暗室", "光が見えたら　ボタンを　押してください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#101418", fg: "#a0d0e8" });
  b.lamp("ga", [0, 2.4, 3.3], "#c0e0f0", 0.09, 6, true);
  b.lamp("ga", [0, 2.4, 7.699999999999999], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ga-hito", [0.0, 0, 9.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ga-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
