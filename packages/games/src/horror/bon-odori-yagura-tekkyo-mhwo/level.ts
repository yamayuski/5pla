import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河原の盆踊り会場の櫓の下の物置（x=-3〜3, z=0〜12）。太鼓 taiko, 提灯箱 chouchin, 浴衣 yukata, 音頭の譜面 ondo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a5a");
  const wall = b.mat("#6a5a6a");
  const ceil = b.mat("#241c24");
  b.room("bo", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080608"), { locked: true, interactive: false });
  b.register("taiko", b.box("taiko", [1.0, 0.9, 1.0], [-1.8, 0.45, 3.5], b.mat("#903020")));
  b.register("chouchin", b.box("chouchin", [0.8, 0.5, 0.5], [2.3, 0.25, 5.5], b.mat("#c04040")));
  b.register("yukata", b.box("yukata", [0.6, 1.0, 0.1], [-2.8, 1.4, 8], b.mat("#6080c0")));
  b.register("ondo", b.box("ondo", [0.5, 0.03, 0.35], [2.4, 0.9, 9.5], b.mat("#e0d8c0")));
  b.sign("bo-s", ["物置", "撤収　本日中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#402838", fg: "#ffe0e8" });
  b.lamp("bo", [0, 2.5999999999999996, 3.5999999999999996], "#ffb0c0", 0.09, 6, true);
  b.lamp("bo", [0, 2.5999999999999996, 8.399999999999999], "#ffb0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bon-hito", [1.6, 0, 9.2], { ...fig, cloth: "#181018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bon-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
