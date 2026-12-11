import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 熱気球の格納庫（x=-3〜3, z=0〜12）。籠 kago、バーナー burner、搭乗者名簿 meibo6、ガスボンベ bombe、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5848");
  const wall = b.mat("#807c68");
  const ceil = b.mat("#403c30");
  b.room("kk", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181610"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [1.4, 1.0, 1.4], [0, 0.5, 5], b.mat("#8a6a3a")));
  b.register("burner", b.box("burner", [0.4, 0.8, 0.4], [-2.4, 0.4, 3], b.mat("#a0a0a0")));
  b.register("meibo6", b.box("meibo6", [0.5, 0.04, 0.4], [2.2, 0.95, 3.5], b.mat("#f0e8d0")));
  b.register("bombe", b.box("bombe", [0.4, 1.2, 0.4], [2.5, 0.6, 8], b.mat("#c04030")));
  b.sign("kk-s", ["格納庫", "飛行前点検　必須"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d0a020", fg: "#201000" });
  b.lamp("kk", [0, 4.8, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("kk", [0, 4.8, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakuk", [-2.0, 0, 9.0], { ...fig, cloth: "#706050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyakuk2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
