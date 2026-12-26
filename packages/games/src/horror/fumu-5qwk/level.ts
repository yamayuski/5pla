import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祖母の家の縁側と仏間（x=-3〜3, z=0〜12）。縁側の板 itaban, 植木鉢 uekibachi, 障子 shoji, 仏間の座布団 zabuton, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#483828");
  const ceil = b.mat("#080604");
  b.room("fm", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("itaban", b.box("itaban", [1.2, 0.05, 0.5], [0.0, 0.03, 3.0], b.mat("#604020")));
  b.register("uekibachi", b.box("uekibachi", [0.5, 0.5, 0.5], [-2.4, 0.25, 5.0], b.mat("#805040")));
  b.register("shoji", b.box("shoji", [0.1, 1.8, 1.4], [2.8, 0.9, 7.0], b.mat("#e0d8c0")));
  b.register("zabuton", b.box("zabuton", [0.7, 0.1, 0.7], [0.0, 0.05, 10.0], b.mat("#702030")));
  b.sign("fm-s", ["縁側", "板の　継ぎ目を　またいで　お歩き"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#080604", fg: "#ffe0b0" });
  b.lamp("fm", [0, 2.3, 3.5999999999999996], "#ffe0b0", 0.09, 6, true);
  b.lamp("fm", [0, 2.3, 8.399999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fm-hito", [0.0, 0, 9.6], { ...fig, cloth: "#030201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fm-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
