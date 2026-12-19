import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 城跡の石垣の抜け道と櫓台（x=-2〜2, z=0〜12）。案内板 annai, 石灯籠 toro, 井戸 ido, 古い門の扉 mon, 公園への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a62");
  const wall = b.mat("#4a4a44");
  const ceil = b.mat("#0a0e10");
  b.room("sr", [0, 0, 6.0], 4, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("annai", b.box("annai", [0.9, 1.0, 0.1], [-1.9, 1.4, 2.4], b.mat("#8a7a58")));
  b.register("toro", b.box("toro", [0.6, 1.2, 0.6], [1.5, 0.6, 4.6], b.mat("#7a7a72")));
  b.register("ido", b.box("ido", [1.0, 0.6, 1.0], [-1.2, 0.3, 7.0], b.mat("#5a5a54")));
  b.register("mon", b.box("mon", [0.2, 2.2, 1.4], [1.9, 1.1, 9.4], b.mat("#4a3a28")));
  b.sign("sr-s", ["石垣", "夜間　立入禁止　崩落　注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0e10", fg: "#c8d8c0" });
  b.lamp("sr", [0, 3.0, 3.5999999999999996], "#c8d8c0", 0.09, 6, true);
  b.lamp("sr", [0, 3.0, 8.399999999999999], "#c8d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 10.6], { ...fig, cloth: "#020304", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
