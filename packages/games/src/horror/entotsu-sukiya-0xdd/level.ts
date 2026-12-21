import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銭湯跡の釜場（x=-3〜3, z=0〜12）。ボイラー boira, 梯子 hashigo, 薪置き場 makiba, 点検札 tenken2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a48");
  const wall = b.mat("#606060");
  const ceil = b.mat("#282828");
  b.room("et", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("boira", b.box("boira", [1.6, 1.6, 1.4], [-1.8, 0.8, 3.5], b.mat("#383838")));
  b.register("hashigo", b.box("hashigo", [0.5, 3.0, 0.1], [2.5, 1.5, 6], b.mat("#707070")));
  b.register("makiba", b.box("makiba", [0.8, 0.6, 0.8], [-2.4, 0.3, 8], b.mat("#6a5030")));
  b.register("tenken2", b.box("tenken2", [0.4, 0.3, 0.05], [2.7, 1.4, 9], b.mat("#d8d0a0")));
  b.sign("et-s", ["釜場", "取り壊し　前日　点検"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404040", fg: "#f0f0e0" });
  b.lamp("et", [0, 3.4, 3.5999999999999996], "#d0d0c0", 0.09, 6, true);
  b.lamp("et", [0, 3.4, 8.399999999999999], "#d0d0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("susu-hito", [1.6, 0, 9.4], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("susu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
