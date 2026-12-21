import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃斎場の敷地と炉前室（x=-2〜2, z=0〜12）。点検口 tenken, 炉の扉 robira, 供花台 kyoka, 線香立て senko, 敷地の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707470");
  const wall = b.mat("#505450");
  const ceil = b.mat("#0e100e");
  b.room("ks", [0, 0, 6.0], 4, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("tenken", b.box("tenken", [0.5, 0.5, 0.1], [-1.9, 1.0, 2.4], b.mat("#505050")));
  b.register("robira", b.box("robira", [1.2, 1.6, 0.2], [0.0, 0.8, 5.0], b.mat("#6a6a6a")));
  b.register("kyoka", b.box("kyoka", [0.8, 0.8, 0.5], [1.5, 0.4, 7.0], b.mat("#a0a090")));
  b.register("senko", b.box("senko", [0.3, 0.4, 0.3], [-1.5, 0.2, 8.8], b.mat("#707060")));
  b.sign("ks-s", ["炉前室", "故人を　偲び　静粛に　お願いします"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e100e", fg: "#d0e0c8" });
  b.lamp("ks", [0, 3.0, 3.5999999999999996], "#d0e0c8", 0.09, 6, true);
  b.lamp("ks", [0, 3.0, 8.399999999999999], "#d0e0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
