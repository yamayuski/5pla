import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂防ダム内部の点検廊（x=-1.5〜1.5, z=0〜14）。排水孔 kou, 水位計 sui, 非常灯 hijou, 鉄梯子 hashigo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505050");
  const wall = b.mat("#606060");
  const ceil = b.mat("#202020");
  b.room("ds", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kou", b.box("kou", [0.3, 0.3, 0.1], [-1.4, 0.4, 3], b.mat("#101818")));
  b.register("sui", b.box("sui", [0.2, 1.0, 0.3], [1.3, 1.3, 5.5], b.mat("#a0a8a0")));
  b.register("hijou", b.box("hijou", [0.4, 0.2, 0.1], [-1.4, 2.2, 8], b.mat("#40c060")));
  b.register("hashigo", b.box("hashigo", [0.6, 2.2, 0.1], [1.0, 1.1, 11], b.mat("#706860")));
  b.sign("ds-s", ["点検廊", "足元注意　濡れた足跡は　追わないこと"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#202828", fg: "#c8e0e0" });
  b.lamp("ds", [0, 2.4, 4.2], "#d0e0e0", 0.09, 6, true);
  b.lamp("ds", [0, 2.4, 9.799999999999999], "#d0e0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ds-hito", [0.0, 0, 12.4], { ...fig, cloth: "#060808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ds-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
