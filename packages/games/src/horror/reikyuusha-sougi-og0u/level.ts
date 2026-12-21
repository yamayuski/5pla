import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 葬儀社の駐車場と霊柩車の運転席（x=-3〜3, z=0〜12）。運転席 handle, バックミラー mirror, 棺の窓 kan, 運行表 unkou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c2c34");
  const wall = b.mat("#40404c");
  const ceil = b.mat("#14141a");
  b.room("rk", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030306"), { locked: true, interactive: false });
  b.register("handle", b.box("handle", [0.7, 0.7, 0.1], [-1.6, 1.0, 3], b.mat("#202020")));
  b.register("mirror", b.box("mirror", [0.4, 0.25, 0.05], [0.0, 1.6, 4], b.mat("#a0a8b0")));
  b.register("kan", b.box("kan", [0.9, 0.9, 2.0], [2.2, 0.6, 6.5], b.mat("#201c18")));
  b.register("unkou", b.box("unkou", [0.4, 0.05, 0.3], [-2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("rk-s", ["運転席", "回送　棺　空　一基"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#202028", fg: "#f0f0ff" });
  b.lamp("rk", [0, 2.3, 3.5999999999999996], "#c0c0e0", 0.09, 6, true);
  b.lamp("rk", [0, 2.3, 8.399999999999999], "#c0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("reikyu-yurei", [-1.6, 0, 9.6], { ...fig, cloth: "#e8e8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("reikyu-yurei2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
