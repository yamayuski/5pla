import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下の私設シェルター（x=-2〜2, z=0〜9）。耐圧扉 taiatsu、備蓄棚 bichiku、空気清浄機 kuuki、日誌 nisshi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#4c4c44");
  b.room("ksh", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1a1a16"), { locked: true, interactive: false });
  b.register("taiatsu", b.box("taiatsu", [1.2, 2.0, 0.2], [0, 1.0, 8.8], b.mat("#505858")));
  b.register("bichiku", b.box("bichiku", [0.6, 1.6, 2.0], [-1.6, 0.8, 4], b.mat("#807868")));
  b.register("kuuki", b.box("kuuki", [0.6, 0.8, 0.5], [1.6, 0.4, 3], b.mat("#709080")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.04, 0.3], [1.7, 0.9, 6], b.mat("#e0d8c0")));
  b.sign("ksh-s", ["シェルター", "収容人数　二名"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#d0a020", fg: "#201808" });
  b.lamp("ksh", [0, 2.1999999999999997, 2.6999999999999997], "#d8e0c8", 0.09, 6, true);
  b.lamp("ksh", [0, 2.1999999999999997, 6.3], "#d8e0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hito9", [-0.6, 0, 7.4], { ...fig, cloth: "#404040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hito10", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
