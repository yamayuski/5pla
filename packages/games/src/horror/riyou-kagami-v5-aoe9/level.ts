import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店後の理容室（x=-3〜3, z=0〜10）。三面鏡 kagami, 理容椅子 isu, サインポール pole, シャンプー台 shanpu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a5a");
  const wall = b.mat("#8a7a6a");
  const ceil = b.mat("#3a2e24");
  b.room("rv", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [1.8, 1.2, 0.1], [0, 1.5, 1.5], b.mat("#202a30")));
  b.register("isu", b.box("isu", [0.8, 1.0, 0.8], [0, 0.5, 3.5], b.mat("#802020")));
  b.register("pole", b.box("pole", [0.3, 1.6, 0.3], [2.6, 0.8, 3], b.mat("#c0c0c0")));
  b.register("shanpu", b.box("shanpu", [0.8, 0.9, 1.0], [-2.4, 0.45, 7], b.mat("#a8a8a0")));
  b.sign("rv-s", ["理容室", "本日　貸切　（お客様以外　お断り）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503828", fg: "#ffe8c0" });
  b.lamp("rv", [0, 2.5999999999999996, 3.0], "#ffe0b0", 0.09, 6, true);
  b.lamp("rv", [0, 2.5999999999999996, 7.0], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rv-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0c0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rv-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
