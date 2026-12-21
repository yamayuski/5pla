import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下駐車場の精算所と通路（x=-3〜3, z=0〜12）。精算機 seisan, 柱 hashira, 車 kuruma, 案内板 annai, 出口ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#4a4a50");
  const ceil = b.mat("#06060a");
  b.room("pk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000002"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.8, 1.4, 0.5], [-2.2, 0.7, 2.4], b.mat("#305060")));
  b.register("hashira", b.box("hashira", [0.8, 3.0, 0.8], [0.0, 1.5, 4.6], b.mat("#707078")));
  b.register("kuruma", b.box("kuruma", [1.8, 1.2, 3.6], [2.0, 0.6, 7.0], b.mat("#202a40")));
  b.register("annai", b.box("annai", [1.0, 0.5, 0.1], [-2.6, 1.6, 9.0], b.mat("#30a050")));
  b.sign("pk-s", ["駐車場", "B3　出口は　あちら"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06060a", fg: "#30e070" });
  b.lamp("pk", [0, 2.8, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("pk", [0, 2.8, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pk-hito", [0.0, 0, 10.0], { ...fig, cloth: "#020204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
