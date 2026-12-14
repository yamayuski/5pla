import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い家の二階の子ども部屋（x=-2.5〜2.5, z=0〜8）。糸電話 itodenwa, 押入れ oshiire, 勉強机 tsukue, 壁の穴 ana, 階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#686050");
  b.room("id", [0, 0, 4.0], 5, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050404"), { locked: true, interactive: false });
  b.register("itodenwa", b.box("itodenwa", [0.1, 0.1, 0.1], [0.8, 0.4, 3], b.mat("#e0d0b0")));
  b.register("oshiire", b.box("oshiire", [1.6, 2.0, 0.5], [-1.5, 1.0, 7.7], b.mat("#8a7a58")));
  b.register("tsukue", b.box("tsukue", [1.0, 0.7, 0.6], [1.6, 0.35, 5], b.mat("#7a5a38")));
  b.register("ana", b.box("ana", [0.1, 0.1, 0.05], [0, 0.8, 7.95], b.mat("#050505")));
  b.sign("id-s", ["子ども部屋", "おもちゃ　（押入れの中に）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#807058", fg: "#f8f0d0" });
  b.lamp("id", [0, 2.1999999999999997, 2.4], "#f0e0b8", 0.09, 6, true);
  b.lamp("id", [0, 2.1999999999999997, 5.6], "#f0e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("id-hito", [-1.5, 0, 6.5], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("id-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
