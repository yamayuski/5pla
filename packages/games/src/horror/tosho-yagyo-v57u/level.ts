import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学図書館の閉架書庫（x=-3〜3, z=0〜12）。移動書架 shoka, 請求カウンター counter, 脚立 kyatatsu, 台車 daisha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#8a8068");
  const ceil = b.mat("#4a4230");
  b.room("ty", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0c08"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [1.0, 2.2, 3.0], [-2.2, 1.1, 5], b.mat("#5a4a30")));
  b.register("counter", b.box("counter", [1.4, 1.0, 0.5], [2.0, 0.5, 3], b.mat("#7a6a4a")));
  b.register("kyatatsu", b.box("kyatatsu", [0.5, 1.6, 0.5], [2.6, 0.8, 7.5], b.mat("#8a7a50")));
  b.register("daisha", b.box("daisha", [0.8, 0.6, 0.5], [-2.2, 0.3, 9], b.mat("#808078")));
  b.sign("ty-s", ["書庫", "閉架書庫　関係者以外立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a4a2a", fg: "#ffffff" });
  b.lamp("ty", [0, 2.8, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("ty", [0, 2.8, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakusei", [1.8, 0, 9.6], { ...fig, cloth: "#585048", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gakusei2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
