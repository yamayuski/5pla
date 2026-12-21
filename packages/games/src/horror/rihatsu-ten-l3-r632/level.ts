import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 理容室の店内（x=-2.5〜2.5, z=0〜11）。理容椅子 isu, 洗髪台 senpatsu, 三面鏡 sanmen, サインポール pole, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0b0b0");
  const wall = b.mat("#b0c0c0");
  const ceil = b.mat("#404848");
  b.room("rh", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("isu", b.box("isu", [0.8, 1.0, 0.8], [-1.5, 0.5, 3], b.mat("#802020")));
  b.register("senpatsu", b.box("senpatsu", [0.9, 0.9, 0.7], [2.0, 0.45, 5], b.mat("#e0e0e0")));
  b.register("sanmen", b.box("sanmen", [1.4, 1.2, 0.1], [-1.8, 1.4, 7.5], b.mat("#b0c0d0")));
  b.register("pole", b.box("pole", [0.2, 1.2, 0.2], [2.2, 0.6, 9.5], b.mat("#d03030")));
  b.sign("rh-s", ["理容室", "本日の営業は　終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304040", fg: "#e0fff0" });
  b.lamp("rh", [0, 2.5999999999999996, 3.3], "#f0fff8", 0.09, 6, true);
  b.lamp("rh", [0, 2.5999999999999996, 7.699999999999999], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rh-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
