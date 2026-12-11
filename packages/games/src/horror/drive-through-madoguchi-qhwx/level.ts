import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ドライブスルーの受け渡し口（x=-3〜3, z=0〜10）。注文スピーカー supika、受け渡し窓 mado3、紙袋の山 kamibukuro、メニュー板 menuban、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8706a");
  const wall = b.mat("#c88a80");
  const ceil = b.mat("#703a30");
  b.room("dt", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241210"), { locked: true, interactive: false });
  b.register("supika", b.box("supika", [0.4, 0.8, 0.3], [-2.6, 1.2, 3], b.mat("#404040")));
  b.register("mado3", b.box("mado3", [1.6, 1.2, 0.2], [1.0, 1.2, 4.5], b.mat("#a0c0d0")));
  b.register("kamibukuro", b.box("kamibukuro", [0.8, 0.8, 0.6], [-2.2, 0.4, 6.5], b.mat("#d8b078")));
  b.register("menuban", b.box("menuban", [1.4, 1.0, 0.1], [2.8, 1.8, 7], b.mat("#f0e0c0")));
  b.sign("dt-s", ["ドライブスルー", "お待ちのお客様　一名"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d0402c", fg: "#ffffff" });
  b.lamp("dt", [0, 2.5999999999999996, 3.0], "#fff0d0", 0.09, 6, true);
  b.lamp("dt", [0, 2.5999999999999996, 7.0], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenin", [1.0, 0, 7.8], { ...fig, cloth: "#d04020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tenin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
