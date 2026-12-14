import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の改修中の一階（x=-3〜3, z=0〜12）。ちゃぶ台 chabudai, 押し入れ oshiire, 柱時計 hashira, 仏間の襖 fusuma, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#9a8a70");
  const ceil = b.mat("#4a3a28");
  b.room("kn", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("chabudai", b.box("chabudai", [1.2, 0.4, 1.2], [-1.5, 0.2, 3.5], b.mat("#5a3a20")));
  b.register("oshiire", b.box("oshiire", [1.6, 1.8, 0.7], [2.5, 0.9, 5.5], b.mat("#c8b080")));
  b.register("hashira", b.box("hashira", [0.4, 0.8, 0.2], [-2.8, 1.6, 8], b.mat("#503018")));
  b.register("fusuma", b.box("fusuma", [1.6, 1.9, 0.05], [1.0, 0.95, 11.8], b.mat("#d8c8a0")));
  b.sign("kn-s", ["古民家", "改修工事中　立入禁止　（階段は　存在しません）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483820", fg: "#f0e0b0" });
  b.lamp("kn", [0, 2.5, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("kn", [0, 2.5, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
