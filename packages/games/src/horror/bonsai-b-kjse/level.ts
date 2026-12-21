import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い盆栽園の庭と温室（x=-2.5〜2.5, z=0〜12）。如雨露 joro, 黒松 matsu, 水桶 oke, 棚 tana, 門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a44");
  const wall = b.mat("#344232");
  const ceil = b.mat("#0e140c");
  b.room("bs", [0, 0, 6.0], 5, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("joro", b.box("joro", [0.5, 0.4, 0.2], [-1.8, 0.2, 3.0], b.mat("#5a7a50")));
  b.register("matsu", b.box("matsu", [0.8, 1.0, 0.8], [1.8, 0.5, 5.0], b.mat("#2a4a2a")));
  b.register("oke", b.box("oke", [0.7, 0.6, 0.7], [-1.8, 0.3, 8.0], b.mat("#6a5a40")));
  b.register("tana", b.box("tana", [1.6, 1.2, 0.5], [1.8, 0.6, 10.0], b.mat("#6a5a40")));
  b.sign("bs-s", ["盆栽園", "水やりは　日没後　一鉢ずつ　声をかけて"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e140c", fg: "#d0f0c0" });
  b.lamp("bs", [0, 2.8, 3.5999999999999996], "#d0f0c0", 0.09, 6, true);
  b.lamp("bs", [0, 2.8, 8.399999999999999], "#d0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 10.8], { ...fig, cloth: "#030502", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
