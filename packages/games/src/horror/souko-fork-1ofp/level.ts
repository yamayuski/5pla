import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 物流倉庫の荷捌き場（x=-3〜3, z=0〜12）。パレット pallet、荷札機 nafuda4、フォークリフト fork、点検表 tenken、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5e58");
  const wall = b.mat("#7c7e78");
  const ceil = b.mat("#404440");
  b.room("sf", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#12140e"), { locked: true, interactive: false });
  b.register("pallet", b.box("pallet", [1.4, 1.4, 1.4], [-2.0, 0.7, 5], b.mat("#a08850")));
  b.register("nafuda4", b.box("nafuda4", [0.4, 0.6, 0.3], [2.4, 0.9, 3], b.mat("#406080")));
  b.register("fork", b.box("fork", [1.0, 1.2, 1.6], [2.0, 0.6, 8], b.mat("#e0a020")));
  b.register("tenken", b.box("tenken", [0.5, 0.04, 0.4], [2.4, 0.95, 5], b.mat("#e8e0c8")));
  b.sign("sf-s", ["荷捌き場", "夜間作業　二名以上"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#e0a020", fg: "#201000" });
  b.lamp("sf", [0, 3.8, 3.5999999999999996], "#e0e0c0", 0.09, 6, true);
  b.lamp("sf", [0, 3.8, 8.399999999999999], "#e0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin7", [-1.8, 0, 9.4], { ...fig, cloth: "#e0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin8", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
