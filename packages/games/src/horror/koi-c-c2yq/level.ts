import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古寺の庭園の池と石橋（x=-3〜3, z=0〜12）。餌の袋 esa, 石灯籠 tourou, 石橋 ishibashi, 池の岩 iwa, 庫裏への道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a58");
  const wall = b.mat("#34423e");
  const ceil = b.mat("#0a1210");
  b.room("kc", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("esa", b.box("esa", [0.4, 0.5, 0.3], [-2.2, 0.25, 3.0], b.mat("#a08040")));
  b.register("tourou", b.box("tourou", [0.5, 1.4, 0.5], [2.2, 0.7, 5.0], b.mat("#707068")));
  b.register("ishibashi", b.box("ishibashi", [1.0, 0.2, 4.0], [0, 0.1, 7.5], b.mat("#808078")));
  b.register("iwa", b.box("iwa", [1.4, 0.8, 1.0], [-2.2, 0.4, 9.5], b.mat("#605a50")));
  b.sign("kc-s", ["庭園", "鯉に　餌を　やりすぎないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a1210", fg: "#c0e8e0" });
  b.lamp("kc", [0, 3.1999999999999997, 3.5999999999999996], "#c0e8e0", 0.09, 6, true);
  b.lamp("kc", [0, 3.1999999999999997, 8.399999999999999], "#c0e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kc-hito", [0.0, 0, 10.6], { ...fig, cloth: "#020504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kc-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
