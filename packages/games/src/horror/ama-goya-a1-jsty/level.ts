import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海辺の海女小屋（x=-2.5〜2.5, z=0〜12）。木札掛け fuda, 磯桶 oke, 囲炉裏 irori, 濡れた足跡の土間 doma, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605848");
  const wall = b.mat("#706050");
  const ceil = b.mat("#2c2418");
  b.room("am", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.8, 0.6, 0.1], [-2.4, 1.6, 3], b.mat("#a08050")));
  b.register("oke", b.box("oke", [0.5, 0.4, 0.5], [2.0, 0.2, 5], b.mat("#b09060")));
  b.register("irori", b.box("irori", [0.9, 0.2, 0.9], [-1.6, 0.1, 8], b.mat("#403028")));
  b.register("doma", b.box("doma", [1.4, 0.02, 1.4], [1.8, 0.01, 10], b.mat("#202830")));
  b.sign("am-s", ["海女小屋", "戻った者の　名を　数えるな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403020", fg: "#f0e0b0" });
  b.lamp("am", [0, 2.4, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("am", [0, 2.4, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("am-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("am-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
