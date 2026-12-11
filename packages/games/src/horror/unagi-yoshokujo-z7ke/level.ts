import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** うなぎ養殖ハウス（x=-3〜3, z=0〜12）。養殖池 ike3, 水温計 suion, 餌の袋 esa, ポンプ pump, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506a58");
  const wall = b.mat("#7a9a88");
  const ceil = b.mat("#304038");
  b.room("ug", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1410"), { locked: true, interactive: false });
  b.register("ike3", b.box("ike3", [2.2, 0.3, 3.0], [-1.6, 0.15, 4], b.mat("#2a4a50")));
  b.register("suion", b.box("suion", [0.2, 1.2, 0.2], [2.6, 0.6, 3.5], b.mat("#a0a0a0")));
  b.register("esa", b.box("esa", [0.6, 0.6, 0.5], [2.4, 0.3, 7], b.mat("#8a7a50")));
  b.register("pump", b.box("pump", [0.8, 0.8, 0.8], [-2.4, 0.4, 9], b.mat("#506070")));
  b.sign("ug-s", ["養殖場", "水温　二十八度　異常なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a6a50", fg: "#e8fff0" });
  b.lamp("ug", [0, 3.0, 3.5999999999999996], "#d0ffe0", 0.09, 6, true);
  b.lamp("ug", [0, 3.0, 8.399999999999999], "#d0ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ikebito", [-1.6, 0, 9.8], { ...fig, cloth: "#384848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ikebito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
