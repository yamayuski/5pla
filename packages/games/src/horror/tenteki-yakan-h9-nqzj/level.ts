import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の病棟の廊下（x=-2〜2, z=0〜18）。点滴スタンド tenteki, ナースカート cart, 車椅子 kuruma, 面会者名簿 meibo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c4c0");
  const wall = b.mat("#d0dcd8");
  const ceil = b.mat("#68746e");
  b.room("ty", [0, 0, 9.0], 4, 18, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030504"), { locked: true, interactive: false });
  b.register("tenteki", b.box("tenteki", [0.1, 1.8, 0.1], [-1.4, 0.9, 4], b.mat("#c0c8c8")));
  b.register("cart", b.box("cart", [0.7, 0.9, 0.5], [1.4, 0.45, 7], b.mat("#a0b0b0")));
  b.register("kuruma", b.box("kuruma", [0.6, 0.9, 0.7], [-1.2, 0.45, 11], b.mat("#304050")));
  b.register("meibo", b.box("meibo", [0.5, 0.1, 0.35], [1.5, 1.0, 14], b.mat("#e0e0d0")));
  b.sign("ty-s", ["病棟", "面会時間　終了しました"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#406058", fg: "#e0fff0" });
  b.lamp("ty", [0, 2.5999999999999996, 5.3999999999999995], "#d8fff0", 0.09, 6, true);
  b.lamp("ty", [0, 2.5999999999999996, 12.6], "#d8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ty-hito", [0.0, 0, 16.4], { ...fig, cloth: "#080c0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ty-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
