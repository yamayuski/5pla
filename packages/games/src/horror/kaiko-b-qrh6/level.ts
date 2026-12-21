import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 二階の蚕室と蚕棚（x=-2.5〜2.5, z=0〜13）。蚕棚 tana, 桑籠 kuwa, 繭 mayu, 火鉢 hibachi, 梯子口の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#887858");
  const wall = b.mat("#584428");
  const ceil = b.mat("#0a0804");
  b.room("kb", [0, 0, 6.5], 5, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [1.8, 1.6, 0.6], [-1.6, 0.8, 3.0], b.mat("#6a5030")));
  b.register("kuwa", b.box("kuwa", [0.8, 0.5, 0.8], [1.8, 0.25, 5.2], b.mat("#506030")));
  b.register("mayu", b.box("mayu", [0.6, 0.5, 0.6], [-1.8, 0.25, 7.6], b.mat("#e8e0c0")));
  b.register("hibachi", b.box("hibachi", [0.8, 0.5, 0.8], [1.8, 0.25, 9.6], b.mat("#403028")));
  b.sign("kb-s", ["蚕室", "蚕　は　今　何　と　言っ　て　い　ます　か"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0804", fg: "#ffd890" });
  b.lamp("kb", [0, 2.4, 3.9], "#ffd890", 0.09, 6, true);
  b.lamp("kb", [0, 2.4, 9.1], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 11.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
